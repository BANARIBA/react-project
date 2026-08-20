import { HttpException, HttpStatus } from '@nestjs/common';

export const ErrorHandleException = (error: unknown): HttpException => {
  if (error instanceof HttpException) {
    throw error;
  }

  const mongooseError = error as {
    code?: number;
    keyValue?: Record<string, unknown>;
    message?: string;
  };

  // MongoDB / Mongoose: duplicate key
  if (mongooseError.code === 11000) {
    throw new HttpException(
      `El registro ya se encuentra registrado en la base de datos.`,
      HttpStatus.BAD_REQUEST,
    );
  }

  throw new HttpException(
    'Something went wrong.',
    HttpStatus.INTERNAL_SERVER_ERROR,
  );
};
