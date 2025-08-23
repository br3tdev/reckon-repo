import type { IconProps } from '@workspace/ui/components/ui/icons';

import { Logos as LogoIcons } from '@workspace/ui/components/ui/icons';

type Logo = {
  name: string;
  logo: React.ComponentType<IconProps> | string;
  className: string;
};

type LogosProps = {
  title?: string;
  subtitle?: string;
  logos?: Logo[];
};

function Logos({
  title = 'Trusted by these companies',
  subtitle = "Used by the world's leading companies",
  logos = [
    {
      name: 'Vercel',
      logo: LogoIcons.logo1,
      className: 'w-auto',
    },
    {
      name: 'Astro',
      logo: LogoIcons.logo2,
      className: 'w-auto',
    },
    {
      name: 'Supabase',
      logo: LogoIcons.logo3,
      className: 'w-auto',
    },
    {
      name: 'Figma',
      logo: LogoIcons.logo4,
      className: 'w-auto',
    },
  ],
}: LogosProps) {
  return (
    <section className="dark:bg-[#09090B] relative overflow-hidden px-2.5 lg:px-0 flex items-center justify-center">
      <div className="border-r border-l relative container border py-20 px-5 max-w-[1200]">
        <div className="container">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-5xl">{title}</h2>
            {/* <p className="mt-1 text-muted-foreground">{subtitle}</p> */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:gap-12">
              {logos.map((logo, index) =>
                typeof logo.logo === 'string'
                  ? (
                    <img
                      key={index}
                      src={logo.logo}
                      alt={`${logo.name} logo`}
                      width={109}
                      height={48}
                      className={logo.className}
                    />
                  )
                  : (
                    <div key={index} className={logo.className}>
                      <logo.logo />
                    </div>
                  ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Logos };
