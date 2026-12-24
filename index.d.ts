type ChatTurn = {
  id: string;
  prompt: string;
  answer: string;
};

type GenerateImage = {
  url: string;
  prompt: string;
};

type Workspace = {
  turns: ChatTurn[];
  pending: boolean;
  send: (prompt: string) => Promise<void>;
  error: string;
  image: GenerateImage | null;
};
