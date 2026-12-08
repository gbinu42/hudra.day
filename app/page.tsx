import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Edit3,
  GraduationCap,
  Library,
  Scroll,
} from "lucide-react";
import ArticleTitle from "@/components/ArticleTitle";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HomeFeature from "@/components/peshitta/HomeFeature";
import HomeRecordings from "@/components/peshitta/HomeRecordings";
import { Button } from "@/components/ui/button";
import { getArticlesForIndex } from "@/lib/articles";

const library = [
  {
    href: "/books",
    icon: Library,
    title: "Syriac Library",
    text: "Digitized East Syriac liturgical books, including the Hudra and other sacred texts.",
  },
  {
    href: "/hymns",
    icon: Scroll,
    title: "Hymns & Recordings",
    text: "Hymns and prayers with translations, annotations, and audio recordings from all four East Syriac churches.",
  },
  {
    href: "/learn",
    icon: GraduationCap,
    title: "Learn East Syriac",
    text: "A basic course in reading East Syriac, by the Nasrani Foundation.",
  },
];

const churches = [
  {
    name: "Syro-Malabar Church",
    text: "One of the oldest Christian communities in the world, tracing its origins to St. Thomas the Apostle in India. Rich tradition of liturgical manuscripts and theological works.",
  },
  {
    name: "Assyrian Church of the East",
    text: "Ancient apostolic church with headquarters in Erbil, Iraq. Preserves the original East Syriac liturgical tradition and extensive manuscript collections.",
  },
  {
    name: "Chaldean Catholic Church",
    text: "Eastern Catholic church in full communion with Rome, maintaining East Syriac traditions. Significant manuscript heritage from Mesopotamia and beyond.",
  },
  {
    name: "Ancient Church of the East",
    text: "Apostolic church that maintains the traditional East Syriac liturgy and theological heritage, with communities primarily in Iraq and the diaspora.",
  },
];

const cardClass =
  "group rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-primary/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const headingClass = "text-2xl font-semibold sm:text-3xl";

export default function HomePage() {
  const articles = getArticlesForIndex().slice(0, 3);
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-t from-primary/10 via-primary/5 to-white px-4 py-16 sm:py-20"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
            style={{ backgroundImage: "url('/images/header.png')" }}
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h1 className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-2 text-4xl font-semibold tracking-tight sm:text-6xl">
              <span
                lang="syc"
                className="font-east-syriac-malankara-classical font-normal text-primary"
              >
                ܚܘܼܕܪܵ‍ܐ
              </span>
              <span>Hudra</span>
              <span lang="ml" className="text-primary">
                ഹുദ്റാ
              </span>
            </h1>
            <p className="mt-6 text-xl font-medium sm:text-2xl text-balance">
              Digital Archive of East Syriac Liturgical Texts
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance">
              An initiative by{" "}
              <a
                href="https://www.hendoacademy.org"
                className="text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hendo Academy
              </a>{" "}
              to digitize and freely share the East Syriac liturgical tradition:
              books, hymns, articles, and tools for scholars, clergy, and
              communities worldwide.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" className="px-6 text-base" asChild>
                <Link href="/peshitta">
                  <BookOpen aria-hidden />
                  Read the Peshitta
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-6 text-base"
                asChild
              >
                <Link href="/books">Browse Books</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-6 text-base"
                asChild
              >
                <Link href="/hymns">Browse Hymns</Link>
              </Button>
            </div>
          </div>
        </section>

        <HomeFeature />

        <HomeRecordings />

        <section id="library" className="bg-slate-50 px-4 py-16 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className={headingClass}>Explore the Library</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {library.map(({ href, icon: Icon, title, text }) => (
                <Link key={href} href={href} className={`${cardClass} p-6`}>
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 flex items-center justify-between text-lg font-medium transition-colors group-hover:text-primary">
                    {title}
                    <ArrowRight
                      className="size-4 text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-16 flex items-baseline justify-between gap-4">
              <h2 className={headingClass}>Latest Articles</h2>
              <Link
                href="/articles"
                className="shrink-0 text-primary hover:underline"
              >
                All articles
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className={`${cardClass} flex overflow-hidden md:flex-col`}
                >
                  {article.image && (
                    <Image
                      src={article.image}
                      alt=""
                      width={600}
                      height={315}
                      className="w-28 shrink-0 object-cover object-top md:aspect-[40/21] md:w-full"
                    />
                  )}
                  <div className="p-4 md:p-5">
                    <h3 className="font-medium leading-snug transition-colors group-hover:text-primary md:text-lg md:leading-snug">
                      <ArticleTitle
                        article={article}
                        syriacClassName="text-xl font-normal font-east-syriac-adiabene"
                      />
                    </h3>
                    <time
                      dateTime={article.date}
                      className="mt-2 block text-sm text-muted-foreground"
                    >
                      {new Date(article.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        timeZone: "UTC",
                      })}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="editor" className="bg-white px-4 py-16 lg:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className={headingClass}>East Syriac Editor</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-balance">
                Type and edit East Syriac and Garshuni Malayalam texts online,
                with full Unicode support and an on-screen keyboard. It works on
                phones too.
              </p>
              <Button size="lg" className="mt-6 px-6 text-base" asChild>
                <Link href="/editor">
                  <Edit3 aria-hidden />
                  Open the Editor
                </Link>
              </Button>
            </div>
            <Link
              href="/editor"
              aria-label="The Lord's Prayer in Syriac; open the editor"
              className={`${cardClass} p-6 sm:p-8`}
            >
              <p
                lang="syc"
                dir="rtl"
                className="font-east-syriac-malankara-classical text-2xl leading-relaxed text-black sm:text-3xl sm:leading-relaxed"
              >
                ܐܲܒ݂ܘܼܢ ܕܒܲܫܡܲܝܵܐ ܢܸـܬ݂ܩܲܕܲܫ ܫܡܵـܟ݂ ܬܹܐܬܸܐ ܡܲܠܟܘܼܬ݂ܵܟ݂ ܢܸܗܘܸܐ ܨܸܒ݂ܝܵـܢܵـܟ݂: ܐܲܝܟܲܢܵܐ ܕܒܲܫܡܲܝܵܐ
                ܐܵܦ ܒܐܲܪܥܵܐ. ܗܲܒ݂ܠܲܢ ܠܲܚܡܵܐ ܕܣܘܼܢܩܵܢܲܢ ܝܵܘܡܵܢܵܐ: ܘܲܫܒ݂ܘܿܩ ܠܲܢ ܚܵܘ̈ܒܲܝܢ ܘܲܚܛܵܗܲܝ̈ܢ: ܐܲܝܟܲܢܵܐ
                ܕܐܵܦ ܚܢܲܢ ܫܒܲܩܢ ܠܚܲܝܵܒܲܝ̈ܢ. ܘܠܵܐ ܬܲܥܠܲܢ ܠܢܸܣܝܘܿܢܵܐ: ܐܸܠܵܐ ܦܲـܨܵܢ ܡ̣ܢ ܒܝܼܫܵܐ: ܡܸܛܠ
                ܕܕ݂ܝܼܠܵܟ݂ ܗ݇ܝܼ ܡܲܠܟܘܼܬ݂ܵܐ ܘܚܲܝܠܵܐ ܘܬ݂ܸܫܒܘܿܚܬܵܐ ܠܥܵܠܲܡ ܥܵܠܡܝܼܢ: ܐܵܡܹܝܢ.
              </p>
            </Link>
          </div>
        </section>

        <section
          id="mission"
          className="scroll-mt-16 bg-gradient-to-b from-primary/5 to-primary/10 px-4 py-16 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className={headingClass}>Our Mission</h2>
              <blockquote className="mt-6">
                <p
                  lang="syc"
                  dir="rtl"
                  className="font-east-syriac-malankara-classical text-3xl leading-relaxed text-primary sm:text-4xl sm:leading-relaxed"
                >
                  ܡܲܓܵܢ ܢܣܲܒ݂ܬܘܿܢ ܡܲܓܵܢ ܗܲܒ݂ܘ܀ ܡܲܬܲܝ ܝ:ܚ
                </p>
                <p className="mt-2 text-muted-foreground">
                  Freely you have received; freely give. - Matthew 10:8
                </p>
              </blockquote>
              <p className="mt-6 text-lg leading-relaxed text-balance">
                We digitize liturgical books and manuscripts for preservation
                and study, make hymns, recordings, and texts freely available,
                and publish articles on East Syriac liturgy, chant, and
                manuscript traditions.
              </p>
            </div>

            <div id="churches" className="mt-14 scroll-mt-24">
              <h2 className="text-center text-xl font-semibold sm:text-2xl">
                East Syriac Churches
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
                Our work serves the manuscript traditions of the four churches
                of the East Syriac tradition.
              </p>
              <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {churches.map(({ name, text }) => (
                  <div key={name} className="border-t border-primary/20 pt-4">
                    <dt className="font-medium">{name}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
