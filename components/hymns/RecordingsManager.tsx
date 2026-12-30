"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { toast } from "sonner";
import { hymnService, personService } from "@/lib/hymn-services";
import { userService } from "@/lib/firebase-services";
import { UserProfile } from "@/lib/types/auth";
import {
  HymnRecording,
  RecordingType,
  CreateRecordingData,
  CHURCH_TRADITIONS,
} from "@/lib/types/hymn";
import {
  Plus,
  Trash2,
  Music,
  Video,
  ExternalLink,
  Upload,
  X,
  Edit,
  Check,
  XCircle,
  Scissors,
} from "lucide-react";
import { MultiSelect, MultiSelectOption } from "@/components/ui/multi-select";
import { Checkbox } from "@/components/ui/checkbox";
import AudioTrimmer from "./AudioTrimmer";
import { ENABLE_EXPERIMENTAL_FEATURES } from "@/lib/config";
import {
  AUDIO_UPLOAD_ACCEPT,
  CAN_EXTRACT_AUDIO,
  extractAudioFromVideoFile,
  isAcceptedRecordingFile,
  shouldExtractAudioFromVideo,
} from "@/lib/format-file-size";
import { saveErrorMessage } from "@/lib/firebase-errors";
import { checkUploadSize } from "@/lib/storage-upload";
import { isHttpUrl, openExternal } from "@/lib/safe-url";
import { FormError, UploadProgress } from "@/components/ui/upload-progress";
import { getYoutubeEmbedSrc } from "@/lib/youtube";
import RecordingEmbed from "@/components/articles/RecordingEmbed";

const recordingSchema = z
  .object({
    type: z.enum(["audio", "video", "youtube", "link"]),
    url: z.string().optional(),
    title: z.string().optional(),
    performers: z.array(z.string()).optional(),
    year: z
      .union([z.number(), z.nan()])
      .optional()
      .transform((val) =>
        val === undefined || isNaN(val as number) ? undefined : val
      ),
    duration: z.string().optional(),
    description: z.string().optional(),
    church: z.string().optional(),
  })
  .refine(
    (data) => {
      // URL is required for youtube and link types
      if (data.type === "youtube" || data.type === "link") {
        return data.url && data.url.length > 0;
      }
      return true;
    },
    {
      message: "URL is required for YouTube videos and external links",
      path: ["url"],
    }
  )
  .refine(
    (data) => {
      // If URL is provided, it must be a valid URL
      if (data.url && data.url.length > 0) {
        return isHttpUrl(data.url);
      }
      return true;
    },
    {
      message: "Please enter a full web address, starting with https://",
      path: ["url"],
    }
  );

type RecordingFormData = z.infer<typeof recordingSchema>;

interface RecordingsManagerProps {
  hymnId: string;
  recordings: HymnRecording[];
  contributorId: string;
  contributorName: string;
  userRole?: string;
  onUpdate: () => Promise<void> | void;
  hymnName?: string;
}

export default function RecordingsManager({
  hymnId,
  recordings,
  contributorId,
  contributorName,
  userRole,
  onUpdate,
  hymnName,
}: RecordingsManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingRecordingId, setEditingRecordingId] = useState<string | null>(
    null
  );
  const [allPersons, setAllPersons] = useState<
    Array<{ id: string; name: string }>
  >([]);
  const [availableUsers, setAvailableUsers] = useState<UserProfile[]>([]);
  const [recordingContributorId, setRecordingContributorId] =
    useState(contributorId);
  const [usersLoaded, setUsersLoaded] = useState(false);
  const [selectedPerformers, setSelectedPerformers] = useState<
    MultiSelectOption[]
  >([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [adminAudioFile, setAdminAudioFile] = useState<File | null>(null);
  const [downloadYoutubeAudio, setDownloadYoutubeAudio] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadSpeed, setDownloadSpeed] = useState<string>("");
  const [downloadEta, setDownloadEta] = useState<string>("");
  const [downloadedFileSize, setDownloadedFileSize] = useState<string>("");
  const [downloadedBitrate, setDownloadedBitrate] = useState<string>("");
  const [downloadedDuration, setDownloadedDuration] = useState<string>("");
  const [showTrimmer, setShowTrimmer] = useState(false);
  const [fileToTrim, setFileToTrim] = useState<File | null>(null);
  const [compressAudio, setCompressAudio] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isExtractingAudio, setIsExtractingAudio] = useState(false);
  const [originalFileSize, setOriginalFileSize] = useState<number>(0);
  const [compressedFileSize, setCompressedFileSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const adminAudioInputRef = useRef<HTMLInputElement>(null);
  const [titleManuallyEdited, setTitleManuallyEdited] = useState(false);

  // Helper function to format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const isAdmin = userRole === "admin";
  const isEditing = editingRecordingId !== null;
  const hasCurrentUserOption = availableUsers.some(
    (user) => user.uid === contributorId
  );

  const getUserDisplayName = (user: UserProfile) =>
    user.displayName || user.email || user.uid;

  useEffect(() => {
    setRecordingContributorId(contributorId);
  }, [contributorId]);

  // Filter recordings based on user permissions
  const visibleRecordings = recordings.filter((recording) => {
    if (isAdmin) return true; // Admins see all recordings
    if ((recording.status || "approved") === "approved") return true; // Everyone sees approved recordings (default to approved for legacy recordings)
    if (recording.contributorId === contributorId) return true; // Users see their own pending recordings
    return false; // Hide other users' pending/rejected recordings
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<RecordingFormData>({
    resolver: zodResolver(recordingSchema),
    defaultValues: {
      type: "audio",
      url: "",
      title: "",
      year: undefined,
      duration: "",
      description: "",
      church: "",
    },
  });

  const recordingType = watch("type");
  const urlValue = watch("url");
  const titleValue = watch("title");

  // Load all persons for performer selection
  useEffect(() => {
    const loadPersons = async () => {
      try {
        const snapshot = await personService.getAllPersons();
        const personsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          name: doc.data().name,
        }));
        setAllPersons(personsData);
      } catch (error) {
        console.error("Error loading persons:", error);
      }
    };
    loadPersons();
  }, []);

  // Load users for admin contributor selection
  const loadUsers = async () => {
    if (!isAdmin || usersLoaded) return;

    try {
      const users = await userService.getAllUsers(contributorId);
      const activeUsers = users.filter((user) => user.isActive !== false);
      setAvailableUsers(activeUsers);
      setUsersLoaded(true);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  const handleUsersOpenChange = (open: boolean) => {
    if (open) {
      void loadUsers();
    }
  };

  // Auto-generate title when performers are selected
  useEffect(() => {
    // Only auto-generate for new recordings (not when editing)
    if (isEditing) return;

    // Only proceed if hymn name is available
    if (!hymnName) return;

    // Don't override manually edited title
    if (titleManuallyEdited) return;

    if (selectedPerformers.length === 0) {
      // No performers yet - use just the hymn name
      setValue("title", hymnName);
    } else {
      // Generate title: "{hymn name} - {performer(s)}"
      const performerNames = selectedPerformers.map((p) => p.name).join(", ");
      setValue("title", `${hymnName} - ${performerNames}`);
    }
  }, [selectedPerformers, hymnName, isEditing, titleManuallyEdited, setValue]);

  const applyUploadFile = (file: File) => {
    setUploadFile(file);
    setCompressAudio(false);
    setIsCompressing(false);
    setOriginalFileSize(0);
    setCompressedFileSize(0);
    if (recordingType === "audio" && ENABLE_EXPERIMENTAL_FEATURES) {
      setFileToTrim(file);
    } else {
      setShowTrimmer(false);
      setFileToTrim(null);
    }
  };

  const prepareUploadFile = async (file: File) => {
    if (
      recordingType !== "audio" &&
      recordingType !== "video"
    ) {
      return;
    }

    if (!isAcceptedRecordingFile(file, recordingType)) {
      toast.error(
        recordingType === "audio"
          ? `“${file.name}” is not an audio file. Please choose an MP3, M4A, WAV, OGG, OPUS, AAC, FLAC or WebM file.`
          : `“${file.name}” is not a video file. Please choose an MP4, MOV, WebM, MKV or AVI file.`
      );
      return;
    }

    const isVideoForAudio =
      recordingType === "audio" && shouldExtractAudioFromVideo(file);
    try {
      checkUploadSize(file, isVideoForAudio && !CAN_EXTRACT_AUDIO ? "video" : recordingType);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : String(error));
      return;
    }
    setSubmitError(null);

    if (isVideoForAudio && !CAN_EXTRACT_AUDIO) {
      // The audio can't be taken out here, so add the file as a video.
      setValue("type", "video");
      setUploadFile(file);
      setShowTrimmer(false);
      setFileToTrim(null);
      toast.info(
        `“${file.name}” is a video file, so it will be added as a video recording.`
      );
      return;
    }

    if (isVideoForAudio) {
      setIsExtractingAudio(true);
      const toastId = toast.loading("Extracting audio from video...");
      try {
        const audioFile = await extractAudioFromVideoFile(file);
        applyUploadFile(audioFile);
        toast.success(`Extracted audio: ${audioFile.name}`, { id: toastId });
      } catch (error) {
        console.error("Error extracting audio:", error);
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to extract audio from video",
          { id: toastId }
        );
      } finally {
        setIsExtractingAudio(false);
      }
      return;
    }

    applyUploadFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      void prepareUploadFile(e.target.files[0]);
    }
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files?.[0];
    if (file) {
      void prepareUploadFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleFilePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const items = e.clipboardData.items;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.kind === "file") {
        const file = item.getAsFile();
        if (file) {
          void prepareUploadFile(file);
          break;
        }
      }
    }
  };

  const handleEdit = (recording: HymnRecording) => {
    if (!isAdmin) return;

    setEditingRecordingId(recording.id);
    setValue("type", recording.type);
    setValue("url", recording.originalUrl || recording.url || "");
    setValue("title", recording.title || "");
    setValue("year", recording.year);
    setValue("duration", recording.duration || "");
    setValue("description", recording.description || "");
    setValue("church", recording.church || "");

    // Set performers
    if (recording.performers) {
      setSelectedPerformers(
        recording.performers.map((p) => ({
          id: p.id,
          name: p.name,
          value: p.id,
          label: p.name,
        }))
      );
    }

    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingRecordingId(null);
    reset();
    setUploadFile(null);
    setAdminAudioFile(null);
    setDownloadYoutubeAudio(false);
    setDownloadedFileSize("");
    downloadedUrlRef.current = "";
    setSelectedPerformers([]);
    setShowForm(false);
    setShowTrimmer(false);
    setFileToTrim(null);
    setCompressAudio(false);
    setIsCompressing(false);
    setIsExtractingAudio(false);
    setOriginalFileSize(0);
    setCompressedFileSize(0);
    setTitleManuallyEdited(false);
    setSubmitError(null);
    setUploadProgress(null);
  };

  // Handle YouTube audio download when checkbox is checked
  const downloadedUrlRef = useRef<string>("");

  useEffect(() => {
    const handleDownload = async () => {
      const url = urlValue;

      // Only proceed if checkbox is checked, URL exists, and we haven't already downloaded this URL
      if (!url || !downloadYoutubeAudio || isDownloading) return;

      // Prevent downloading the same URL multiple times
      if (downloadedUrlRef.current === url) return;

      downloadedUrlRef.current = url;
      setIsDownloading(true);
      setDownloadProgress(0);
      setDownloadSpeed("");
      setDownloadEta("");

      // Create abort controller for timeout
      const abortController = new AbortController();
      const timeoutId = setTimeout(() => {
        abortController.abort();
      }, 12 * 60 * 1000); // 12 minutes (slightly longer than backend timeout)

      try {
        const response = await fetch("/api/download-youtube", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url: url,
            streamProgress: true,
          }),
          signal: abortController.signal,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.details || "Failed to download audio");
        }

        // Read the streaming response
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        if (!reader) {
          throw new Error("No response body");
        }

        while (true) {
          const { done, value } = await reader.read();

          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || ""; // Keep incomplete line in buffer

          for (const line of lines) {
            if (!line.trim()) continue;

            try {
              const message = JSON.parse(line);

              if (message.type === "progress") {
                setDownloadProgress(message.percent || 0);
                setDownloadSpeed(message.speed || "");
                setDownloadEta(message.eta || "");
              } else if (message.type === "complete") {
                clearTimeout(timeoutId);

                // Convert base64 to blob
                const byteCharacters = atob(message.fileData);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                  byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], { type: message.mimeType });
                const file = new File([blob], message.fileName, {
                  type: message.mimeType,
                });

                // Set file size, bitrate, and duration
                setDownloadedFileSize(formatFileSize(file.size));
                setDownloadedBitrate(message.bitrate || "");
                setDownloadedDuration(message.duration || "");

                // Reset compression state for new downloaded file
                setCompressAudio(false);
                setIsCompressing(false);
                setOriginalFileSize(0);
                setCompressedFileSize(0);

                // Set as the upload file and keep reference for trimming (dev only)
                if (ENABLE_EXPERIMENTAL_FEATURES) {
                  setFileToTrim(file);
                }
                setUploadFile(file);
                const bitrateInfo = message.bitrate
                  ? ` @ ${message.bitrate}bps`
                  : "";
                const durationInfo = message.duration
                  ? ` • ${message.duration}`
                  : "";
                const trimMessage = ENABLE_EXPERIMENTAL_FEATURES
                  ? ' - Click "Trim Audio" if you want to trim it.'
                  : "";
                toast.success(
                  `Audio downloaded successfully! (${formatFileSize(
                    file.size
                  )}${bitrateInfo}${durationInfo})${trimMessage}`
                );
              } else if (message.type === "error") {
                clearTimeout(timeoutId);

                // Parse error message for better user feedback
                let errorMsg = message.message;
                if (errorMsg.includes("No supported JavaScript runtime")) {
                  errorMsg =
                    "YouTube download may have issues. Consider updating yt-dlp for better compatibility.";
                } else if (
                  errorMsg.includes("HTTP Error 403") ||
                  errorMsg.includes("fragment 1 not found")
                ) {
                  errorMsg =
                    "YouTube blocked the download (HTTP 403 Forbidden). This usually means:\n" +
                    "1. Your yt-dlp version is outdated - update it to the latest version\n" +
                    "2. The video may be region-restricted or require authentication\n" +
                    "3. YouTube recently changed their API\n\n" +
                    "To update yt-dlp: Run 'yt-dlp -U' or download the latest version from github.com/yt-dlp/yt-dlp";
                } else if (
                  errorMsg.includes("Requested format is not available")
                ) {
                  errorMsg =
                    "The requested audio format is not available for this video. This may be a region-restricted or private video.";
                }

                throw new Error(errorMsg);
              }
            } catch (parseError) {
              if (
                parseError instanceof Error &&
                !(parseError instanceof SyntaxError)
              ) {
                throw parseError;
              }
              if (line.trim().length > 0) {
                console.error("Failed to parse message:", line, parseError);
              }
            }
          }
        }
      } catch (error) {
        clearTimeout(timeoutId);
        console.error("Error downloading audio:", error);

        // Check if the error is due to abort (timeout)
        if (error instanceof Error && error.name === "AbortError") {
          toast.error(
            "Download timeout - the download took too long (>12 minutes). Try a shorter video or check your connection."
          );
        } else {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to download audio"
          );
        }

        // Uncheck the checkbox on error and reset the ref
        setDownloadYoutubeAudio(false);
        downloadedUrlRef.current = "";
      } finally {
        setIsDownloading(false);
        setDownloadProgress(0);
        setDownloadSpeed("");
        setDownloadEta("");
      }
    };

    if (downloadYoutubeAudio) {
      handleDownload();
    }
  }, [downloadYoutubeAudio, urlValue, isDownloading]);

  // Handle audio compression when checkbox is checked
  useEffect(() => {
    const handleCompress = async () => {
      if (!uploadFile || !compressAudio || isCompressing) return;

      // Don't compress if file is already compressed (has "_compressed" in name)
      if (uploadFile.name.includes("_compressed")) {
        toast.info("This file is already compressed!");
        setCompressAudio(false);
        return;
      }

      setIsCompressing(true);
      const originalSizeToStore = uploadFile.size;
      setOriginalFileSize(originalSizeToStore);

      try {
        const formData = new FormData();
        formData.append("file", uploadFile);
        formData.append("quality", "medium"); // Can be made configurable

        const response = await fetch("/api/compress-audio", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.details || "Failed to compress audio");
        }

        // Get compressed file with original extension
        const blob = await response.blob();
        const fileExtension = uploadFile.name.split(".").pop() || "mp3";
        const originalName = uploadFile.name.replace(/\.[^/.]+$/, "");

        // Get content type from response (API returns correct MIME type)
        const contentType =
          response.headers.get("Content-Type") || "audio/mpeg";

        const compressedFile = new File(
          [blob],
          `${originalName}_compressed.${fileExtension}`,
          {
            type: contentType,
          }
        );

        // Get size information from headers
        const compressedSize = parseInt(
          response.headers.get("X-Compressed-Size") || "0"
        );

        setCompressedFileSize(compressedSize);
        setUploadFile(compressedFile);

        const reduction = (
          ((originalSizeToStore - compressedSize) / originalSizeToStore) *
          100
        ).toFixed(1);
        toast.success(
          `Audio compressed! Original: ${formatFileSize(
            originalSizeToStore
          )}, ` +
            `Compressed: ${formatFileSize(
              compressedSize
            )} (${reduction}% reduction)`
        );
      } catch (error) {
        console.error("Error compressing audio:", error);
        toast.error(
          error instanceof Error ? error.message : "Failed to compress audio"
        );
        // Reset compression state on error
        setCompressAudio(false);
        setOriginalFileSize(0);
        setCompressedFileSize(0);
      } finally {
        setIsCompressing(false);
      }
    };

    if (compressAudio && uploadFile && recordingType === "audio") {
      handleCompress();
    }
  }, [compressAudio, uploadFile, isCompressing, recordingType]);

  const onSubmit = async (data: RecordingFormData) => {
    if (
      !isEditing &&
      (data.type === "audio" || data.type === "video") &&
      !uploadFile
    ) {
      setSubmitError("Please choose an audio or video file to upload.");
      return;
    }
    if ((data.type === "youtube" || data.type === "link") && !data.url) {
      setSubmitError("Please enter the web address of the recording.");
      return;
    }

    setSubmitError(null);
    setIsUploading(true);
    // Files uploaded in this attempt: removed again if saving fails.
    const uploadedUrls: string[] = [];
    const currentRecording = isEditing
      ? recordings.find((r) => r.id === editingRecordingId)
      : undefined;
    try {
      let finalUrl = "";
      let adminAudioUrl: string | undefined;

      // Handle file upload for audio/video (this becomes the main recording URL)
      if ((data.type === "audio" || data.type === "video") && uploadFile) {
        const folder = data.type === "audio" ? "audio" : "video";
        setUploadProgress(0);
        finalUrl = await hymnService.uploadFile(
          hymnId,
          uploadFile,
          folder,
          setUploadProgress
        );
        uploadedUrls.push(finalUrl);
      } else if (data.type === "youtube" || data.type === "link") {
        finalUrl = data.url || "";
      }

      // Handle admin audio upload for YouTube videos
      if (data.type === "youtube" && adminAudioFile && isAdmin) {
        setUploadProgress(0);
        adminAudioUrl = await hymnService.uploadFile(
          hymnId,
          adminAudioFile,
          "audio",
          setUploadProgress
        );
        uploadedUrls.push(adminAudioUrl);
      }

      // Convert selected performers to performer objects
      const performerObjects = selectedPerformers.map((performer) => ({
        ...(performer.id && { id: performer.id }), // Only include id if it exists
        name: performer.name,
      }));

      if (isEditing) {
        // Update existing recording
        const recordingData: Partial<HymnRecording> = {
          type: data.type,
        };

        // Only add fields if they have values (not undefined)
        if (data.title !== undefined && data.title !== "") {
          recordingData.title = data.title;
        }
        if (data.year !== undefined) {
          recordingData.year = data.year;
        }
        if (data.duration !== undefined && data.duration !== "") {
          recordingData.duration = data.duration;
        }
        if (data.description !== undefined && data.description !== "") {
          recordingData.description = data.description;
        }
        if (data.church !== undefined && data.church !== "") {
          recordingData.church = data.church;
        }

        // Only add performers if there are any
        if (performerObjects.length > 0) {
          recordingData.performers = performerObjects;
        }

        // Store original URL if provided (for audio/video)
        if ((data.type === "audio" || data.type === "video") && data.url) {
          recordingData.originalUrl = data.url;
        }

        // Update main URL based on type
        if (data.type === "youtube" || data.type === "link") {
          // For YouTube and links, URL is the main recording URL
          recordingData.url = finalUrl;
        } else if (data.type === "audio" || data.type === "video") {
          // For audio/video, only update URL if new file was uploaded
          if (uploadFile) {
            recordingData.url = finalUrl;
          }
        }

        // Only update admin audio if new file was uploaded
        if (adminAudioFile) {
          recordingData.adminAudioUrl = adminAudioUrl;
        }

        await hymnService.updateRecording(
          hymnId,
          editingRecordingId!,
          recordingData
        );
        // The new file is saved, so the replaced one can go now.
        if (uploadFile && currentRecording?.url && currentRecording.url !== finalUrl) {
          hymnService.deleteFile(currentRecording.url).catch((error) =>
            console.warn("Could not delete the replaced file:", error)
          );
        }
        if (
          adminAudioUrl &&
          currentRecording?.adminAudioUrl &&
          currentRecording.adminAudioUrl !== adminAudioUrl
        ) {
          hymnService.deleteFile(currentRecording.adminAudioUrl).catch((error) =>
            console.warn("Could not delete the replaced admin audio:", error)
          );
        }
        toast.success("Recording updated.");
      } else {
        // Add new recording
        const selectedUser =
          availableUsers.find((user) => user.uid === recordingContributorId) ||
          null;
        const finalContributorId = isAdmin
          ? recordingContributorId
          : contributorId;
        const finalContributorName = isAdmin
          ? selectedUser
            ? getUserDisplayName(selectedUser)
            : contributorName
          : contributorName;

        const newRecordingData: CreateRecordingData = {
          type: data.type,
          url: finalUrl,
          contributorId: finalContributorId,
          contributorName: finalContributorName,
        };

        // Add optional fields only if they have values
        if (data.title) newRecordingData.title = data.title;
        if (data.year) newRecordingData.year = data.year;
        if (data.duration) newRecordingData.duration = data.duration;
        if (data.description) newRecordingData.description = data.description;
        if (data.church) newRecordingData.church = data.church;

        // Store original URL if provided (for audio/video)
        if ((data.type === "audio" || data.type === "video") && data.url) {
          newRecordingData.originalUrl = data.url;
        }

        // Only add performers if there are any
        if (performerObjects.length > 0) {
          newRecordingData.performers = performerObjects;
        }

        // Only add adminAudioUrl if it exists
        if (adminAudioUrl) {
          newRecordingData.adminAudioUrl = adminAudioUrl;
        }

        await hymnService.addRecording(hymnId, newRecordingData, userRole);
        if (userRole === "admin") {
          toast.success("Recording added. Everyone can see it now.");
        } else {
          toast.success(
            "Thank you! Your recording has been sent for review. It is shown to you below, marked “Waiting for review”; others will see it once an admin approves it.",
            { duration: 10000 }
          );
        }
      }

      handleCancelEdit();
      await onUpdate();
    } catch (error) {
      console.error("Error saving recording:", error);
      for (const url of uploadedUrls) {
        hymnService.deleteFile(url).catch(() => undefined);
      }
      const message = saveErrorMessage(
        error,
        isEditing ? "update the recording" : "save your recording"
      );
      setSubmitError(message);
      toast.error(message, { duration: 10000 });
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
    }
  };

  const handleDelete = async (recordingId: string) => {
    if (!confirm("Are you sure you want to delete this recording?")) {
      return;
    }

    try {
      await hymnService.deleteRecording(hymnId, recordingId);
      toast.success("Recording deleted.");
      await onUpdate();
    } catch (error) {
      console.error("Error deleting recording:", error);
      toast.error(saveErrorMessage(error, "delete the recording"));
    }
  };

  const handleApprove = async (recordingId: string) => {
    try {
      await hymnService.updateRecordingStatus(hymnId, recordingId, "approved");
      toast.success("Recording approved. Everyone can see it now.");
      await onUpdate();
    } catch (error) {
      console.error("Error approving recording:", error);
      toast.error(saveErrorMessage(error, "approve the recording"));
    }
  };

  const handleReject = async (recordingId: string) => {
    if (!confirm("Are you sure you want to reject this recording?")) {
      return;
    }

    try {
      await hymnService.updateRecordingStatus(hymnId, recordingId, "rejected");
      toast.success("Recording rejected. Only its contributor and admins can see it.");
      await onUpdate();
    } catch (error) {
      console.error("Error rejecting recording:", error);
      toast.error(saveErrorMessage(error, "reject the recording"));
    }
  };

  const getRecordingIcon = (type: RecordingType) => {
    switch (type) {
      case "audio":
        return <Music className="h-5 w-5" />;
      case "video":
        return <Video className="h-5 w-5" />;
      case "youtube":
      case "link":
        return <ExternalLink className="h-5 w-5" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recordings</CardTitle>
      </CardHeader>
      <CardContent>
        {visibleRecordings.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            No recordings yet. Add the first recording!
          </p>
        ) : (
          <div className="space-y-4">
            {visibleRecordings.map((recording) => {
              const youtubeEmbedSrc =
                recording.type === "youtube"
                  ? getYoutubeEmbedSrc(recording.url)
                  : undefined;
              return (
              <div
                key={recording.id}
                className="flex items-start justify-between p-4 border rounded"
              >
                <div className="flex items-start gap-3 flex-1">
                  {getRecordingIcon(recording.type)}
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">
                      {recording.title || `${recording.type} recording`}
                    </h4>
                    {recording.performers &&
                      recording.performers.length > 0 && (
                        <p className="text-base text-muted-foreground">
                          Performers:{" "}
                          {recording.performers.map((p) => p.name).join(", ")}
                        </p>
                      )}
                    {recording.year && (
                      <p className="text-base text-muted-foreground">
                        Year: {recording.year}
                      </p>
                    )}
                    {recording.church && (
                      <p className="text-base text-muted-foreground">
                        Tradition: {recording.church}
                      </p>
                    )}
                    {recording.description && (
                      <p className="text-base text-muted-foreground italic">
                        {recording.description}
                      </p>
                    )}
                    {recording.contributorName && (
                      <p className="text-sm text-muted-foreground">
                        Added by {recording.contributorName}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          (recording.status || "approved") === "approved"
                            ? "bg-green-100 text-green-800"
                            : (recording.status || "approved") === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {(recording.status || "approved") === "pending"
                          ? "Waiting for review"
                          : (recording.status || "approved") === "rejected"
                          ? "Not approved"
                          : "Approved"}
                      </span>
                      {isAdmin &&
                        (recording.status || "approved") === "pending" && (
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleApprove(recording.id)}
                              className="h-6 px-2 text-green-600 hover:text-green-700"
                            >
                              <Check className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleReject(recording.id)}
                              className="h-6 px-2 text-red-600 hover:text-red-700"
                            >
                              <XCircle className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                    </div>
                    {!isAdmin &&
                      recording.contributorId === contributorId &&
                      (recording.status || "approved") === "pending" && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Only you and the admins can see this recording until
                          it is approved.
                        </p>
                      )}
                    {/* Audio/Video/YouTube Player */}
                    {(recording.type === "audio" ||
                      recording.type === "video") && (
                      <div className="mt-3">
                        {recording.type === "audio" ? (
                          <audio
                            controls
                            preload="none"
                            controlsList="nodownload"
                            className="w-full h-8"
                          >
                            <source src={recording.url} type="audio/mpeg" />
                            <source src={recording.url} type="audio/mp4" />
                            <source src={recording.url} type="audio/webm" />
                            <source src={recording.url} type="audio/wav" />
                            <source src={recording.url} type="audio/ogg" />
                            Your browser does not support the audio element.
                          </audio>
                        ) : (
                          <video
                            controls
                            preload="none"
                            controlsList="nodownload"
                            className="w-full max-w-md rounded border"
                          >
                            <source src={recording.url} type="video/mp4" />
                            <source src={recording.url} type="video/webm" />
                            <source src={recording.url} type="video/ogg" />
                            Your browser does not support the video element.
                          </video>
                        )}
                      </div>
                    )}
                    {youtubeEmbedSrc && (
                      <RecordingEmbed
                        src={youtubeEmbedSrc}
                        title={
                          recording.title || `${recording.type} recording`
                        }
                        className="mt-3"
                      />
                    )}

                    {isAdmin && recording.adminAudioUrl && (
                      <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded">
                        <p className="text-xs text-red-800 font-semibold mb-1">
                          Admin Audio (Private)
                        </p>
                        <audio controls preload="none" className="w-full h-8">
                          <source
                            src={recording.adminAudioUrl}
                            type="audio/mpeg"
                          />
                          Your browser does not support the audio element.
                        </audio>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {recording.type === "youtube" && !youtubeEmbedSrc && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openExternal(recording.url)}
                    >
                      Watch
                    </Button>
                  )}
                  {recording.type === "link" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openExternal(recording.url)}
                    >
                      Visit
                    </Button>
                  )}
                  {(recording.type === "audio" || recording.type === "video") &&
                    recording.originalUrl &&
                    !recording.originalUrl.includes(
                      "firebasestorage.googleapis.com"
                    ) && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openExternal(recording.originalUrl)}
                      >
                        Open
                      </Button>
                    )}
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(recording)}
                    >
                      <Edit className="h-4 w-4 text-blue-500" />
                    </Button>
                  )}
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(recording.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        )}

        {/* Add New Recording Form */}
        <Collapsible open={showForm} onOpenChange={setShowForm}>
          <CollapsibleContent>
            <div className="border rounded-lg p-4 mt-6 bg-muted/50">
              <h3 className="text-lg font-semibold mb-4">
                {isEditing ? "Edit Recording" : "Add New Recording"}
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {isAdmin && !isEditing && (
                  <div className="space-y-2">
                    <Label htmlFor="recording-contributor">Added By</Label>
                    <Select
                      value={recordingContributorId}
                      onValueChange={(value) =>
                        setRecordingContributorId(value)
                      }
                      onOpenChange={handleUsersOpenChange}
                    >
                      <SelectTrigger id="recording-contributor">
                        <SelectValue placeholder="Select user" />
                      </SelectTrigger>
                      <SelectContent>
                        {!hasCurrentUserOption && (
                          <SelectItem value={contributorId}>
                            {contributorName} (you)
                          </SelectItem>
                        )}
                        {availableUsers.map((user) => (
                          <SelectItem key={user.uid} value={user.uid}>
                            {getUserDisplayName(user)}
                            {user.uid === contributorId ? " (you)" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="recording-type">Recording Type</Label>
                  <Select
                    value={recordingType}
                    onValueChange={(value: RecordingType) =>
                      setValue("type", value)
                    }
                  >
                    <SelectTrigger id="recording-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube Video</SelectItem>
                      <SelectItem value="audio">Audio File</SelectItem>
                      <SelectItem value="video">Video File</SelectItem>
                      <SelectItem value="link">External Link</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {(recordingType === "audio" || recordingType === "video") && (
                  <div className="space-y-2">
                    <Label htmlFor="file-upload">Upload File</Label>
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors"
                      onDrop={handleFileDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onPaste={handleFilePaste}
                    >
                      <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <p className="text-sm text-gray-600 mb-2">
                        Drag and drop your file here, paste from clipboard, or
                        click to browse
                      </p>
                      {recordingType === "audio" && (
                        <p className="text-xs text-muted-foreground mb-2">
                          {CAN_EXTRACT_AUDIO
                            ? "Video files are accepted - audio will be extracted automatically"
                            : "A video file chosen here is added as a video recording"}
                        </p>
                      )}
                      {isExtractingAudio && (
                        <p className="text-sm text-blue-600 font-medium mb-2">
                          Extracting audio from video...
                        </p>
                      )}
                      <Input
                        id="file-upload"
                        type="file"
                        accept={
                          recordingType === "audio"
                            ? AUDIO_UPLOAD_ACCEPT
                            : "video/*"
                        }
                        onChange={handleFileSelect}
                        className="hidden"
                        ref={fileInputRef}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Choose File
                      </Button>
                    </div>
                    {uploadFile && (
                      <div className="space-y-2 mt-2">
                        <p className="text-sm text-muted-foreground">
                          Selected: {uploadFile.name} (
                          {formatFileSize(uploadFile.size)})
                        </p>
                        {recordingType === "audio" &&
                          ENABLE_EXPERIMENTAL_FEATURES && (
                            <div className="flex items-center gap-2 p-3 border rounded bg-green-50">
                              <Checkbox
                                id="compress-audio"
                                checked={compressAudio}
                                onCheckedChange={(checked) => {
                                  if (!checked) {
                                    // Reset when unchecked
                                    setCompressedFileSize(0);
                                    setOriginalFileSize(0);
                                  }
                                  setCompressAudio(checked === true);
                                }}
                                disabled={isCompressing}
                                className="h-4 w-4"
                              />
                              <Label
                                htmlFor="compress-audio"
                                className="text-xs font-normal cursor-pointer flex-1"
                              >
                                <div className="flex flex-col gap-1">
                                  <span className="font-medium">
                                    Compress audio before upload
                                  </span>
                                  {isCompressing && (
                                    <span className="text-green-600 font-medium">
                                      Compressing... Please wait.
                                    </span>
                                  )}
                                  {!isCompressing &&
                                    compressedFileSize > 0 &&
                                    originalFileSize > 0 && (
                                      <span className="text-green-700">
                                        ✓ Before:{" "}
                                        {formatFileSize(originalFileSize)} →
                                        After:{" "}
                                        {formatFileSize(compressedFileSize)} (
                                        {(
                                          ((originalFileSize -
                                            compressedFileSize) /
                                            originalFileSize) *
                                          100
                                        ).toFixed(1)}
                                        % smaller)
                                      </span>
                                    )}
                                  {!isCompressing &&
                                    compressedFileSize === 0 &&
                                    uploadFile && (
                                      <span className="text-gray-600">
                                        Current size:{" "}
                                        {formatFileSize(uploadFile.size)}
                                      </span>
                                    )}
                                </div>
                              </Label>
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                )}

                {(recordingType === "youtube" || recordingType === "link") && (
                  <div className="space-y-2">
                    <Label htmlFor="recording-url">URL *</Label>
                    <Input
                      id="recording-url"
                      {...register("url")}
                      placeholder="https://..."
                    />
                    {errors.url && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.url.message}
                      </p>
                    )}
                  </div>
                )}

                {(recordingType === "audio" || recordingType === "video") && (
                  <div className="space-y-2">
                    <Label htmlFor="recording-url-alt">
                      Source URL (optional - link to where audio/video was taken
                      from)
                    </Label>
                    <Input
                      id="recording-url-alt"
                      {...register("url")}
                      placeholder="https://..."
                    />
                    {errors.url && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.url.message}
                      </p>
                    )}
                  </div>
                )}

                {recordingType === "audio" &&
                  urlValue &&
                  (urlValue.includes("youtube.com") ||
                    urlValue.includes("youtu.be") ||
                    urlValue.includes("facebook.com") ||
                    urlValue.includes("fb.com") ||
                    urlValue.includes("fb.watch") ||
                    urlValue.includes("instagram.com")) &&
                  ENABLE_EXPERIMENTAL_FEATURES && (
                    <div className="flex flex-col gap-2 p-3 border rounded bg-blue-50">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="download-youtube-audio"
                          checked={downloadYoutubeAudio}
                          onCheckedChange={(checked) => {
                            if (!checked) {
                              // Reset when unchecked
                              downloadedUrlRef.current = "";
                              setDownloadedFileSize("");
                              setDownloadedBitrate("");
                              setDownloadedDuration("");
                              setUploadFile(null);
                              setShowTrimmer(false);
                              setFileToTrim(null);
                              setCompressAudio(false);
                              setIsCompressing(false);
                              setOriginalFileSize(0);
                              setCompressedFileSize(0);
                              setDownloadProgress(0);
                              setDownloadSpeed("");
                              setDownloadEta("");
                            }
                            setDownloadYoutubeAudio(checked === true);
                          }}
                          className="h-4 w-4"
                        />
                        <Label
                          htmlFor="download-youtube-audio"
                          className="text-xs font-normal cursor-pointer flex-1"
                        >
                          <div className="flex flex-col gap-1">
                            <span>
                              Download audio from YouTube/Facebook/Instagram using yt-dlp
                            </span>
                            {!isDownloading && downloadedFileSize && (
                              <span className="text-green-600 font-medium">
                                ✓ Downloaded ({downloadedFileSize}
                                {downloadedBitrate &&
                                  ` @ ${downloadedBitrate}bps`}
                                {downloadedDuration &&
                                  ` • ${downloadedDuration}`}
                                )
                              </span>
                            )}
                          </div>
                        </Label>
                      </div>
                      {isDownloading && (
                        <div className="space-y-2 mt-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-blue-700 font-medium">
                              Downloading...{" "}
                              {downloadProgress > 0
                                ? `${downloadProgress.toFixed(1)}%`
                                : ""}
                            </span>
                            <div className="flex gap-3 text-blue-600">
                              {downloadSpeed && <span>{downloadSpeed}</span>}
                              {downloadEta && <span>ETA: {downloadEta}</span>}
                            </div>
                          </div>
                          <div className="w-full bg-blue-200 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-blue-600 h-full transition-all duration-300 ease-out"
                              style={{ width: `${downloadProgress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                {recordingType === "youtube" && isAdmin && (
                  <div className="space-y-2">
                    <Label
                      htmlFor="admin-audio"
                      className="flex items-center gap-2"
                    >
                      <span>Admin Audio File (optional)</span>
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">
                        Admin Only
                      </span>
                    </Label>
                    <div className="flex gap-2">
                      <input
                        type="file"
                        id="admin-audio"
                        accept="audio/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setAdminAudioFile(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        ref={adminAudioInputRef}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => adminAudioInputRef.current?.click()}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Audio File
                      </Button>
                      {adminAudioFile && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setAdminAudioFile(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    {adminAudioFile && (
                      <p className="text-sm text-muted-foreground">
                        Selected: {adminAudioFile.name}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Upload an audio file for this YouTube video. This file
                      will only be visible to admins.
                    </p>
                  </div>
                )}

                {/* Audio Trimmer */}
                {showTrimmer && fileToTrim && ENABLE_EXPERIMENTAL_FEATURES && (
                  <AudioTrimmer
                    key={fileToTrim.name + fileToTrim.size}
                    audioFile={fileToTrim}
                    onTrimComplete={(trimmedFile, metadata) => {
                      setUploadFile(trimmedFile);
                      setFileToTrim(trimmedFile); // Update fileToTrim so re-trimming uses the trimmed version
                      setShowTrimmer(false);
                      // Update metadata with trimmed file's actual values
                      if (metadata?.bitrate) {
                        setDownloadedBitrate(metadata.bitrate);
                      }
                      if (metadata?.duration) {
                        setDownloadedDuration(metadata.duration);
                      }
                      // Reset compression state when trimmed since it's a new file
                      setCompressAudio(false);
                      setIsCompressing(false);
                      setOriginalFileSize(0);
                      setCompressedFileSize(0);
                      toast.success("Audio trimmed and ready to upload!");
                    }}
                    onCancel={() => {
                      setShowTrimmer(false);
                      // Keep the current upload file (either trimmed or original)
                      if (!uploadFile && fileToTrim) {
                        setUploadFile(fileToTrim);
                      }
                    }}
                  />
                )}

                {/* Show trim button for ANY selected audio file (downloaded via yt-dlp or uploaded directly) */}
                {!showTrimmer &&
                  recordingType === "audio" &&
                  uploadFile &&
                  ENABLE_EXPERIMENTAL_FEATURES && (
                    <div className="flex items-center gap-2 p-3 border rounded bg-green-50">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-green-800">
                          Audio ready: {uploadFile.name}
                        </p>
                        <p className="text-xs text-green-600">
                          Size: {formatFileSize(uploadFile.size)}
                          {downloadedBitrate &&
                            ` • Bitrate: ${downloadedBitrate}bps`}
                          {downloadedDuration &&
                            ` • Duration: ${downloadedDuration}`}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Use the current uploadFile for trimming (which could already be trimmed)
                          setFileToTrim(uploadFile);
                          setShowTrimmer(true);
                        }}
                      >
                        <Scissors className="h-4 w-4 mr-2" />
                        Trim Audio
                      </Button>
                    </div>
                  )}

                {/* Show file info in production without trim button */}
                {recordingType === "audio" &&
                  uploadFile &&
                  !ENABLE_EXPERIMENTAL_FEATURES && (
                    <div className="flex items-center gap-2 p-3 border rounded bg-green-50">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-green-800">
                          Audio ready: {uploadFile.name}
                        </p>
                        <p className="text-xs text-green-600">
                          Size: {formatFileSize(uploadFile.size)}
                          {downloadedBitrate &&
                            ` • Bitrate: ${downloadedBitrate}bps`}
                          {downloadedDuration &&
                            ` • Duration: ${downloadedDuration}`}
                        </p>
                      </div>
                    </div>
                  )}

                <div className="space-y-2">
                  <Label htmlFor="recording-title">Title (optional)</Label>
                  <Input
                    id="recording-title"
                    {...register("title")}
                    placeholder="Recording title"
                    onChange={(e) => {
                      setValue("title", e.target.value);
                      // Mark as manually edited if the user types something
                      setTitleManuallyEdited(true);
                    }}
                  />
                  {!isEditing &&
                    hymnName &&
                    !titleManuallyEdited &&
                    titleValue && (
                      <p className="text-xs text-muted-foreground">
                        {selectedPerformers.length > 0
                          ? "Auto-generated from hymn name and performer"
                          : "Auto-filled from hymn name"}
                      </p>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="performers">Performers</Label>
                    <MultiSelect
                      options={allPersons.map((p) => ({
                        value: p.id,
                        label: p.name,
                      }))}
                      selected={selectedPerformers}
                      onSelectionChange={setSelectedPerformers}
                      placeholder="Select performer"
                      searchPlaceholder="Search persons..."
                      emptyMessage="No persons found."
                      allowCustom={true}
                      customPlaceholder="Add custom performer name..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="recording-year">Year (optional)</Label>
                    <Input
                      id="recording-year"
                      type="number"
                      {...register("year", { valueAsNumber: true })}
                      placeholder="2024"
                      onWheel={(e) => e.currentTarget.blur()}
                    />
                    {errors.year && (
                      <p className="text-sm text-red-500 mt-1">
                        {errors.year.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recording-duration">
                      Duration (optional)
                    </Label>
                    <Input
                      id="recording-duration"
                      {...register("duration")}
                      placeholder="e.g., 3:45"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="church-tradition">
                      Church Tradition (optional)
                    </Label>
                    <Select
                      value={watch("church")}
                      onValueChange={(value) => setValue("church", value)}
                    >
                      <SelectTrigger id="church-tradition">
                        <SelectValue placeholder="Select tradition" />
                      </SelectTrigger>
                      <SelectContent>
                        {CHURCH_TRADITIONS.map((church) => (
                          <SelectItem key={church} value={church}>
                            {church}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recording-description">
                    Description (optional)
                  </Label>
                  <Textarea
                    id="recording-description"
                    {...register("description")}
                    placeholder="Additional notes about this recording"
                    rows={3}
                  />
                </div>

                {uploadProgress !== null && (
                  <UploadProgress
                    percent={uploadProgress}
                    fileName={uploadFile?.name ?? adminAudioFile?.name}
                  />
                )}
                <FormError message={submitError} />

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={isUploading || isDownloading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      isUploading ||
                      isDownloading ||
                      isCompressing ||
                      isExtractingAudio
                    }
                  >
                    {isDownloading
                      ? "Downloading audio..."
                      : isExtractingAudio
                      ? "Extracting audio..."
                      : isCompressing
                      ? "Compressing audio..."
                      : isUploading
                      ? uploadProgress !== null && uploadProgress < 100
                        ? `Uploading… ${uploadProgress}%`
                        : "Saving..."
                      : isEditing
                      ? "Update Recording"
                      : "Submit Recording"}
                  </Button>
                </div>
              </form>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Prominent Submit Recording Button */}
        <div className="flex justify-center pt-6 border-t mt-6">
          <Button
            size="lg"
            className="px-8 py-3 text-base font-semibold"
            onClick={() => {
              if (showForm) {
                handleCancelEdit();
              } else {
                setShowForm(true);
              }
            }}
          >
            <Plus className="h-5 w-5 mr-3" />
            {showForm ? "Cancel" : "Submit an Audio/Video Recording"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
