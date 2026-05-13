import { useState } from "react";
import { GptMessage } from "../../shared/components/chat-bubbles/GptMessage";
import { MyMessage } from "../../shared/components/chat-bubbles/MyMessage";
import { TypingLoader } from "../../shared/components/loaders/TypingLoader";
import { TextMessageBox } from "../../shared/components/chat-inpur-boxes/TextMessageBox";
import { correctionsUsiungAIAgent } from "./services/orthography.service";
import type { OrthographyResponse } from "./interfaces";
import { GptOrthographyMessage } from "../../shared/components/chat-bubbles/GptOrthographyMessage";

interface Message {
  text: string;
  isGPT: boolean;
  info: OrthographyResponse;
}

export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    //  TODO: Llamar a la función de corrección y actualizar el estado con la respuesta
    const data = await correctionsUsiungAIAgent(text);
    // console.log(data);
    if (!data.ok) {
      setMessages((prev) => [
        ...prev,
        { text: "No se pudo realiar la correcion", isGPT: true, info: data },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { text: data.message, isGPT: false, info: data },
      ]);
    }
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola puedes escribir tus textos aqui para ser corregidos" />

          {messages.map((message, index) =>
            message.isGPT ? (
              <GptOrthographyMessage
                key={index}
                userScore={message.info.userScore}
                message={message.info.message}
                errors={message.info.errors || []}
              />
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
      {/* <TextMessageBoxFile
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que desea"
        disabledCorrections={true}
      /> */}
      {/* <TextMessageBoxWithSelect
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que desea"
        disabledCorrections={true}
        options={[
          { id: "1", text: "Opción 1" },
          { id: "2", text: "Opción 2" },
          { id: "3", text: "Opción 3" },
        ]}
      /> */}
    </div>
  );
};
