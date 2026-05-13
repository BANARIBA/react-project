interface Props {
  userScore: number;
  message: string;
  errors: string[];
}

export const GptOrthographyMessage = ({ userScore, message, errors }: Props) => {
  return (
    <div className="col-start-1 col-end-9 p-3 rounded-lg">
      <div className="flex flex-row items-start">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 shrink-0">
          G
        </div>
        <div className="relative ml-3 text-sm bg-black bg-opacity-25 pt-3 pb-2 px-4 shadow rounded-xl">
          {userScore && <h3>Puntaje: {userScore}%</h3>}
          <p>{message}</p>
          
          {errors.length === 0 ? (
            <p>No se encontraron errores</p>
          ) : (
            /* Changed from <p> to <div> */
            <div>
              <strong>Errores encontrados:</strong>
              <ul>
                {errors.map((error: string, index: number) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};