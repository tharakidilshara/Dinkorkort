export type TheoryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type TheoryBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    }
  | { type: "image"; image: TheoryImage }
  | { type: "imageGrid"; images: TheoryImage[] };

export type TheoryLesson = {
  id: string;
  title: string;
  blocks: TheoryBlock[];
};
