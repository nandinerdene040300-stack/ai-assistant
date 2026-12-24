"use client";

import { PromptInput, Welcome } from "./_components";
import { ChatPageContent } from "./_components/chat/ChatPageContent";
import { useWorkspaceContext } from "./workspace/WorkspaceProvider";

const Page = () => {
  const workspace = useWorkspaceContext();

  return (
    <ChatPageContent workspace={workspace}>
      <PromptInput mode="chat" />
    </ChatPageContent>
  );
};
export default Page;
