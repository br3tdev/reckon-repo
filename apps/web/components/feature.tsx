import { Tabs, TabsContent, TabsList, TabsTrigger } from '@workspace/ui/components/ui/tabs';

function Feature() {
  return (
    <section className="bg-obsidian px-2.5 lg:px-0 flex justify-center">
      <div className="border-r-dark-gray border-l-dark-gray border-b-dark-gray border-x border-b px-0">
        <div className="container w-full max-w-[1200]">
          <Tabs defaultValue="feature-1" className="gap-0">
            <TabsList className="flex h-auto w-full flex-col bg-background md:flex-row p-0">
              <TabsTrigger
                value="feature-1"
                className="flex w-full h-36 flex-col items-start justify-center gap-1 rounded-none border-r border-r-primary/40 p-4 text-left whitespace-normal text-primary"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start lg:gap-4">
                  <p className="text-lg font-semibold md:text-2xl lg:text-xl">Get Started</p>
                </div>
                <p className="font-normal text-muted-foreground md:block">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </TabsTrigger>
              <TabsTrigger
                value="feature-2"
                className="flex w-full h-36 flex-col items-start justify-center gap-1 rounded-none border-r border-r-primary/40 p-4 text-left whitespace-normal text-primary"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start lg:gap-4">
                  <p className="text-lg font-semibold md:text-2xl lg:text-xl">Get Ideas</p>
                </div>
                <p className="font-normal text-muted-foreground md:block">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </TabsTrigger>
              <TabsTrigger
                value="feature-3"
                className="flex w-full h-36 flex-col items-start justify-center gap-1 rounded-none p-4 text-left whitespace-normal text-primary"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start lg:gap-4">
                  <p className="text-lg font-semibold md:text-2xl lg:text-xl">Build</p>
                </div>
                <p className="font-normal text-muted-foreground md:block">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="feature-1">
              <img
                src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg"
                alt=""
                className="aspect-video rounded-md object-cover"
              />
            </TabsContent>
            <TabsContent value="feature-2">
              <img
                src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-2.svg"
                alt=""
                className="aspect-video rounded-md object-cover"
              />
            </TabsContent>
            <TabsContent value="feature-3">
              <img
                src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-3.svg"
                alt=""
                className="aspect-video rounded-md object-cover"
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

export { Feature };
