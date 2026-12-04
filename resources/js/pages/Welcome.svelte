<script lang="ts">
    import laravel from '../../images/laravel.svg';
    import sky from '../../images/sky.webp';

    let { laravelVersion }: { laravelVersion: string } = $props();

    const docs = 'https://github.com/laravel/go-framework/tree/main/docs';
</script>

<div class="relative flex min-h-screen flex-col items-center overflow-hidden bg-white px-4 py-4 text-[#1b1b18] sm:px-6 md:justify-center md:py-0">
    <div class="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-20" style={`background-image: url(${sky})`}></div>

    <main class="relative grid w-full max-w-3xl gap-6 rounded-sm bg-white/95 p-7 shadow-[0_1px_2px_rgba(27,27,24,0.04),0_12px_40px_-12px_rgba(27,27,24,0.12)] ring-1 ring-[#1b1b18]/5 backdrop-blur-xl opacity-100 transition-all duration-1000 motion-safe:starting:translate-y-2 starting:opacity-0 sm:p-8 md:mb-[4vh] md:grid-cols-2 md:gap-10">
        <div class="flex flex-col">
            <h1>
                <img src={laravel} alt="Laravel" class="h-8 w-auto sm:h-9" />
            </h1>

            <h2 class="mt-8 text-sm font-medium">Let's get started</h2>
            <p class="mt-1 text-[13px] leading-relaxed text-[#706f6c]">
                Your application is running. Here is where to go next:
            </p>

            <ol class="mt-5 text-[13px]">
                <li class="relative flex items-start gap-3 py-1.5 leading-5">
                    <span class="relative mt-[2.5px] flex size-[15px] shrink-0 items-center justify-center rounded-full border border-[#1b1b18]/10 bg-white shadow-[0_1px_2px_rgba(27,27,24,0.06)]">
                        <span class="size-[5px] rounded-full bg-[#1b1b18]/15"></span>
                    </span>
                    <span>Add a route to <code class="rounded-sm bg-[#1b1b18]/5 px-1 py-0.5 font-mono whitespace-nowrap text-[12px] text-[#1b1b18]">routes/web.go</code></span>
                </li>
                <li class="relative flex items-start gap-3 py-1.5 leading-5">
                    <span class="absolute top-[16px] left-[7px] h-full w-px bg-[#1b1b18]/10"></span>
                    <span class="relative mt-[2.5px] flex size-[15px] shrink-0 items-center justify-center rounded-full border border-[#1b1b18]/10 bg-white shadow-[0_1px_2px_rgba(27,27,24,0.06)]">
                        <span class="size-[5px] rounded-full bg-[#1b1b18]/15"></span>
                    </span>
                    <span>Write its page in <code class="rounded-sm bg-[#1b1b18]/5 px-1 py-0.5 font-mono whitespace-nowrap text-[12px] text-[#1b1b18]">resources/js/pages</code></span>
                </li>
                <li class="relative flex items-start gap-3 py-1.5 leading-5">
                    <span class="relative mt-[2.5px] flex size-[15px] shrink-0 items-center justify-center rounded-full border border-[#1b1b18]/10 bg-white shadow-[0_1px_2px_rgba(27,27,24,0.06)]">
                        <span class="size-[5px] rounded-full bg-[#1b1b18]/15"></span>
                    </span>
                    <span><a href={docs} target="_blank" class="inline-flex items-center gap-1 font-medium text-[#f53003] underline decoration-[#f53003]/30 underline-offset-4 transition hover:decoration-[#f53003]">Documentation<svg viewBox="0 0 10 11" fill="none" class="size-2.5" aria-hidden="true"><path d="M7.7 1.7L1.3 8.1M7.7 1.7H2.7M7.7 1.7V6.7" stroke="currentColor" stroke-linecap="square" /></svg></a></span>
                </li>
            </ol>

            <div class="mt-6">
                <a href="https://cloud.laravel.com" target="_blank" class="inline-block rounded-sm bg-[#1b1b18] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-black">
                    Deploy on Laravel Cloud
                </a>
            </div>

            <p class="mt-6 flex items-center gap-3 text-xs text-[#706f6c]">
                Laravel for Go v{laravelVersion}
                <a href="https://github.com/laravel/go-framework" target="_blank" class="inline-flex items-center gap-1 font-medium text-[#f53003] underline decoration-[#f53003]/30 underline-offset-4 transition hover:decoration-[#f53003]">View on GitHub<svg viewBox="0 0 10 11" fill="none" class="size-2.5" aria-hidden="true"><path d="M7.7 1.7L1.3 8.1M7.7 1.7H2.7M7.7 1.7V6.7" stroke="currentColor" stroke-linecap="square" /></svg></a>
            </p>
        </div>

        <div class="flex items-center border-t border-[#1b1b18]/8 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <figure class="relative">
                <span aria-hidden="true" class="absolute -top-7 -left-1 font-serif text-7xl leading-none text-[#f53003]/20 select-none">&ldquo;</span>
                <blockquote class="relative font-serif text-2xl leading-tight text-balance text-[#1b1b18] italic md:text-[28px]">
                    Every great thing was once just an idea someone cared enough to finish.
                </blockquote>
                <p class="mt-4 text-[13px] leading-relaxed text-[#706f6c]">
                    Laravel began as one, over a decade ago. The story continues with you, so go make something&nbsp;
                    <span class="text-[#f53003]">wonderful</span>.
                </p>
            </figure>
        </div>
    </main>
</div>