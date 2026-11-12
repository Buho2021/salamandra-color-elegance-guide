export function readDesign(): {
  site: string;
  components: string;
  quiz: string;
  theme: Record<string, any> & { fontFamily: Record<string, string[]> };
  buttons: Record<string, Record<string, string>>;
};
export function syncDesign(): void;