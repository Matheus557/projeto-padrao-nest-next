import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException ? exception.getResponse() : 'Internal server error';

    const isProd = process.env.NODE_ENV === 'production';

    response.status(status).json({
      success: false,
      data: null,
      message:
        typeof message === 'string' ? message : ((message as any)?.message ?? 'Unexpected error'),
      ...(isProd ? {} : { error: exception }),
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
