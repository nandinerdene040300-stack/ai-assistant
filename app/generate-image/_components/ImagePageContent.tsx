"use client";

import type { PropsWithChildren } from "react";
import { Download, DownloadIcon, Image, Image as ImageIcon, Loader } from "lucide-react";
import { useWorkspaceContext } from "../../workspace/WorkspaceProvider";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending } = useWorkspaceContext();
  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Describe what you’d like to see. Download your image to keep a copy; it isn’t saved by the app.</p>
          </div>
          {children}
        </section>
        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>

          <div className="grid min-h-80 rounded-3xl space-y-3 place-items-center border border-white/10 bg-white/3 p-4 sm:min-h-112">
            {!image?.url && (
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
                  {pending ? <Loader size={22} className="text-teal-300 animate-spin" /> : <Image className="text-sidebar-ring" size={16.5} />}
                </div>

                <p className="font-medium text-zinc-200">Your image will appear here</p>

                <p className="text-sm leading-6 text-zinc-500">Describe a scene, subject, or style to get started.</p>
              </div>
            )}

            {image?.url && (
              <>
                <img className="z-10" src={image?.url} alt={image?.prompt} />

                <div className="flex flex-wrap items-center justify-between gap-3 text-sm leading-6 text-zinc-400">
                  <p>{image?.prompt}</p>

                  <a href={image?.url} download="generated-image.png" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-300 px-3 py-2 font-medium text-teal-950 hover:bg-teal-200">
                    <DownloadIcon size={15} />
                    Download
                  </a>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
