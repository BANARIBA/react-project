import { useRef, useState } from "react";
import { GptMessage } from "../../shared/components/chat-bubbles/GptMessage";
import { MyMessage } from "../../shared/components/chat-bubbles/MyMessage";
import { TextMessageBox } from "../../shared/components/chat-inpur-boxes/TextMessageBox";
import { TypingLoader } from "../../shared/components/loaders/TypingLoader";
import { prosConsStreamDiscusserAIAgentGenerator } from "./services/pros-cons-stream-discusser.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const ProsConsStreamPage = () => {
  const abortController = useRef<AbortController | null>(null);
  const isRunning = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    if (isRunning.current) {
      abortController.current?.abort();
      abortController.current = new AbortController();
    }
    setIsLoading(true);
    isRunning.current = true;
    setMessages((prev) => [...prev, { text: text, isGPT: false }]);
    const stream = prosConsStreamDiscusserAIAgentGenerator(text, abortController.current?.signal);
    setIsLoading(false);
    setMessages((prev) => [...prev, { text: "", isGPT: true }]);
    for await (const chunk of stream) {
      setMessages((prev) => {
        const updatedMessages = [...prev];
        const lastMessageIndex = updatedMessages.length - 1;
        updatedMessages[lastMessageIndex].text = chunk;
        return updatedMessages;
      });
    }
    isRunning.current = false;
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola puedes escribir lo que sea que desees discutir o comparar desde mi punto de vista" />

          {messages.map((message, index) =>
            message.isGPT ? (
              <GptMessage key={index} text={message.text} />
            ) : (
              <MyMessage key={index} text={message.text} />
            ),
          )}
          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              <TypingLoader />
            </div>
          )}
        </div>
      </div>
      <TextMessageBox
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que desea"
        disabledCorrections={true}
      />
    </div>
  );
};
