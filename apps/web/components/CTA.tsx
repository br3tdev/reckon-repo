type CtaProps = {
  heading?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  buttonText?: string;
  buttonHref?: string;
};

function Cta({
  heading = 'Call to Action',
  description = 'Build faster with our collection of pre-built blocks. Speed up your development and ship features in record time.',
  imageSrc = 'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-dark-1.svg',
  imageAlt = 'Call to action image',
}: CtaProps) {
  return (
    <section className="bg-obsidian relative overflow-hidden px-2.5 lg:px-0 flex items-center justify-center">
      <div className="border-r border-l relative container border max-w-[1200]">
        <div className="container">
          <div className="bg-accent flex w-full flex-col gap-16 overflow-hidden p-8 lg:flex-row lg:items-center lg:p-12">
            <div className="flex-1">
              <h3 className="mb-3 text-2xl font-semibold md:mb-4 md:text-4xl lg:mb-6">{heading}</h3>
              <p className="text-muted-foreground max-w-xl lg:text-lg">{description}</p>
            </div>
            <div className="shrink-0">
              <div className="flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-lg sm:h-40 sm:w-40">
                  <img src={imageSrc} alt={imageAlt} className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Cta };
