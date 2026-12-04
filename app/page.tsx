import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { BookOpen, Globe, Edit3, Church, Scroll, FileText } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HomeFeature from "@/components/peshitta/HomeFeature";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-white to-white">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="py-20 px-4 lg:px-8 bg-gradient-to-t from-primary/10 via-primary/5 to-white relative overflow-hidden"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{ backgroundImage: "url('/images/header.png')" }}
        />
        <div className="container mx-auto text-center relative z-10">
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl tracking-tight mb-4">
              <span className="font-east-syriac-malankara-classical text-primary">
                ܚܘܼܕܪܵ‍ܐ
              </span>
              <span className="mx-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                Hudra
              </span>
              <span className="text-primary font-bold">ഹുദ്റാ</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6">
              Digital Archive of East Syriac Liturgical Texts
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Hudra.day is an initiative by{" "}
              <a
                href="https://www.hendoacademy.org"
                className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hendo Academy
              </a>{" "}
              dedicated to digitizing and freely sharing the Eastern Syriac
              liturgical tradition - through books, hymns, scholarly articles,
              and tools for scholars, clergy, and communities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mt-8">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/peshitta">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Read the Peshitta
                </Link>
              </Button>
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/books">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Browse Books
                </Link>
              </Button>
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/hymns">
                  <Scroll className="mr-2 h-5 w-5" />
                  Browse Hymns
                </Link>
              </Button>
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/articles">
                  <FileText className="mr-2 h-5 w-5" />
                  Browse Articles
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8"
                asChild
              >
                <Link href="/editor">
                  <Edit3 className="mr-2 h-5 w-5" />
                  East Syriac Editor
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <HomeFeature />

      {/* Mission Section */}
      <section id="mission" className="py-20 px-4 lg:px-8 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Preserving and freely sharing the Eastern Syriac liturgical
              heritage through digitization, recordings, and scholarship -
              making it accessible to all.
            </p>
            <blockquote className="mt-10 space-y-3 max-w-3xl mx-auto">
              <p
                className="font-east-syriac-malankara-classical text-3xl md:text-4xl lg:text-5xl text-primary leading-relaxed"
                dir="rtl"
              >
                ܡܲܓܵܢ ܢܣܲܒ݂ܬܘܿܢ ܡܲܓܵܢ ܗܲܒ݂ܘ܀ ܡܲܬܲܝ ܝ:ܚ
              </p>
              <p className="text-lg text-muted-foreground italic">
                Freely you have received; freely give. - Matthew 10:8
              </p>
            </blockquote>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <BookOpen className="h-12 w-12 mx-auto text-primary mb-4" />
                <CardTitle>Digitize</CardTitle>
                <CardDescription>
                  Converting liturgical books and manuscripts into high-quality
                  digital formats for preservation and study
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
                <CardTitle>Share Freely</CardTitle>
                <CardDescription>
                  Making hymns, recordings, and liturgical texts freely
                  available to scholars, clergy, and communities worldwide
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <FileText className="h-12 w-12 mx-auto text-primary mb-4" />
                <CardTitle>Publish</CardTitle>
                <CardDescription>
                  Scholarly articles on East Syriac liturgy, chant, and
                  manuscript traditions across the Church of the East
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section id="quick-access" className="py-20 px-4 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore the Library
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Books, hymns, articles, and editing tools - all in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <BookOpen className="h-16 w-16 mx-auto text-primary mb-4" />
                <CardTitle className="text-2xl">Syriac Library</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base">
                  Browse digitized East Syriac liturgical books, including the
                  Hudra and other sacred texts
                </CardDescription>
                <Button size="lg" className="w-full" asChild>
                  <Link href="/books">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Browse Books
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <Scroll className="h-16 w-16 mx-auto text-primary mb-4" />
                <CardTitle className="text-2xl">Hymns & Recordings</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base">
                  Explore hymns and prayers with translations, annotations, and
                  audio recordings from all four East Syriac churches
                </CardDescription>
                <Button size="lg" className="w-full" asChild>
                  <Link href="/hymns">
                    <Scroll className="mr-2 h-5 w-5" />
                    Browse Hymns
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <FileText className="h-16 w-16 mx-auto text-primary mb-4" />
                <CardTitle className="text-2xl">Articles</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base">
                  Scholarly notes on East Syriac liturgy, chant, and manuscript
                  traditions
                </CardDescription>
                <Button size="lg" className="w-full" asChild>
                  <Link href="/articles">
                    <FileText className="mr-2 h-5 w-5" />
                    Read Articles
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <Edit3 className="h-16 w-16 mx-auto text-primary mb-4" />
                <CardTitle className="text-2xl">East Syriac Editor</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base">
                  Type and edit East Syriac and Garshuni Malayalam texts online
                  with full Unicode support and an on-screen keyboard
                </CardDescription>
                <Button size="lg" className="w-full" asChild>
                  <Link href="/editor">
                    <Edit3 className="mr-2 h-5 w-5" />
                    Launch Editor
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Churches Section */}
      <section id="churches" className="py-20 px-4 lg:px-8 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              East Syriac Churches
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our work serves the manuscript traditions of four churches that
              are part of the East Syriac tradition, each with their unique
              heritage and contributions to Christian liturgical life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Church className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Syro-Malabar Church</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  One of the oldest Christian communities in the world, tracing
                  its origins to St. Thomas the Apostle in India. Rich tradition
                  of liturgical manuscripts and theological works.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Church className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Assyrian Church of the East</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Ancient apostolic church with headquarters in Erbil, Iraq.
                  Preserves the original East Syriac liturgical tradition and
                  extensive manuscript collections.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Church className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Chaldean Catholic Church</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Eastern Catholic church in full communion with Rome,
                  maintaining East Syriac traditions. Significant manuscript
                  heritage from Mesopotamia and beyond.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Church className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Ancient Church of the East</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Apostolic church that maintains the traditional East Syriac
                  liturgy and theological heritage, with communities primarily
                  in Iraq and the diaspora.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Online Syriac Editor Section */}
      <section id="editor" className="py-20 px-4 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Online East Syriac Editor
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our advanced East Syriac online text editor (with Garshuni
                Malayalam support via East Syriac Adiabene) makes it easy to work
                with East Syriac texts, supporting the East Syriac script with
                comprehensive typographical features for accurate transcription
                and study.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Full Unicode East Syriac support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Garshuni Malayalam support (East Syriac Adiabene)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Mobile First Design</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Liturgical text formatting tools (WIP)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Manuscript transcription features (WIP)</span>
                </div>
              </div>

              <Button size="lg" asChild>
                <Link href="/editor">
                  <Edit3 className="mr-2 h-5 w-5" />
                  Launch East Syriac Editor
                </Link>
              </Button>
            </div>
            <Link href="/editor" className="cursor-pointer">
              <div className="bg-white p-8 rounded-lg shadow-lg border hover:shadow-2xl hover:scale-105 hover:border-primary/30 transition-all duration-300 ease-in-out">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded  min-h-[300px] flex items-center justify-center">
                    <div
                      className="font-east-syriac-malankara-classical text-3xl leading-relaxed text-black text-justify hover:text-primary transition-colors duration-300"
                      dir="rtl"
                    >
                      ܐܲܒ݂ܘܼܢ ܕܒܲܫܡܲܝܵܐ ܢܸـܬ݂ܩܲܕܲܫ ܫܡܵـܟ݂ ܬܹܐܬܸܐ ܡܲܠܟܘܼܬ݂ܵܟ݂
                      ܢܸܗܘܸܐ ܨܸܒ݂ܝܵـܢܵـܟ݂: ܐܲܝܟܲܢܵܐ ܕܒܲܫܡܲܝܵܐ ܐܵܦ ܒܐܲܪܥܵܐ.
                      ܗܲܒ݂ܠܲܢ ܠܲܚܡܵܐ ܕܣܘܼܢܩܵܢܲܢ ܝܵܘܡܵܢܵܐ: ܘܲܫܒ݂ܘܿܩ ܠܲܢ ܚܵܘ̈ܒܲܝܢ
                      ܘܲܚܛܵܗܲܝ̈ܢ: ܐܲܝܟܲܢܵܐ ܕܐܵܦ ܚܢܲܢ ܫܒܲܩܢ ܠܚܲܝܵܒܲܝ̈ܢ. ܘܠܵܐ ܬܲܥܠܲܢ
                      ܠܢܸܣܝܘܿܢܵܐ: ܐܸܠܵܐ ܦܲـܨܵܢ ܡ̣ܢ ܒܝܼܫܵܐ: ܡܸܛܠ ܕܕ݂ܝܼܠܵܟ݂ ܗ݇ܝܼ
                      ܡܲܠܟܘܼܬ݂ܵܐ ܘܚܲܝܠܵܐ ܘܬ݂ܸܫܒܘܿܚܬܵܐ ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ: ܐܵܡܹܝܢ.
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
