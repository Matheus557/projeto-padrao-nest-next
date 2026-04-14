import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (data && data.success !== undefined && data.data !== undefined) {
          return data;
        }
        return {
          success: true,
          data: data ?? null,
          message: '',
        };
      }),
    );
  }
}
