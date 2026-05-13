import { useState } from "react";
import { GptMessage } from "../../shared/components/chat-bubbles/GptMessage";
import { MyMessage } from "../../shared/components/chat-bubbles/MyMessage";
import { TypingLoader } from "../../shared/components/loaders/TypingLoader";
import { TextMessageBoxWithSelect } from "../../shared/components/chat-inpur-boxes/TextMessageBoxWithSelect";
import { languages } from "./consts";
import { generateTranslationWithAIAgent } from "./services/translate.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const TranslatePage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string, selectedOption: string) => {
    setIsLoading(true);
    const newMessage: string = `Traduce: "${text}" al idioma ${selectedOption}`;
    setMessages((prev) => [...prev, { text: newMessage, isGPT: false }]);
    //  TODO: llamado al api
    const response = await generateTranslationWithAIAgent({ text: text, lang: selectedOption });
    console.log(response);
    setMessages((prev) => [...prev, { text: response.traduction, isGPT: true }]);
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola puedes escribir tus textos aqui para ser traducidos" />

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
      <TextMessageBoxWithSelect
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que desea"
        options={languages}
      />
    </div>
  );
};
