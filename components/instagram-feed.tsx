import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import Script from "next/script";

interface InstagramFeedProps {
    widgetId?: string;
    username?: string;
    profileUrl?: string;
    description?: string;
    hideGrid?: boolean;
}

export default function InstagramFeed({
    widgetId = "a3ce46667c8c596ebfd57c281eaa4537",
    username = "resultprep_law",
    profileUrl = "https://www.instagram.com/resultprep_law/",
    description = "Stay updated with legal news, exam strategies, and life at ResultPrep.",
    hideGrid = false
}: InstagramFeedProps) {
    return (
        <section className={`bg-white overflow-hidden ${hideGrid ? 'py-10' : 'py-20'}`}>
            <div className="container mx-auto px-6 max-w-7xl">
                <div className={`flex flex-col items-center text-center ${hideGrid ? 'mb-4' : 'mb-16'}`}>
                    <div className="p-3 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-2xl text-white shadow-lg mb-6 animate-bounce">
                        <Instagram className="h-8 w-8" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">
                        Insights from <span className="text-orange-600">@{username}</span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-2xl font-light">
                        {description}
                    </p>
                </div>

                {!hideGrid && (
                    <div className="relative mt-8 max-w-4xl mx-auto">
                        {/* LightWidget Embed */}
                        <div className="w-full relative z-20">
                            <Script src="https://cdn.lightwidget.com/widgets/lightwidget.js" strategy="afterInteractive" />
                            <iframe
                                src={`//lightwidget.com/widgets/${widgetId}.html`}
                                scrolling="no"
                                className="lightwidget-widget w-full border-0 overflow-hidden min-h-[500px]"
                                style={{ width: '100%', border: '0', overflow: 'hidden' }}
                                suppressHydrationWarning
                            ></iframe>
                        </div>

                        {/* Artistic Fade at the bottom */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-30"></div>
                    </div>
                )}

                <div className={`flex justify-center ${hideGrid ? 'mt-6' : 'mt-12'}`}>
                    <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Button
                            variant="outline"
                            className="rounded-full px-8 py-6 border-2 border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all gap-2"
                        >
                            <Instagram className="h-5 w-5" />
                            Follow @{username}
                        </Button>
                    </a>
                </div>
            </div>
        </section>
    );
}
