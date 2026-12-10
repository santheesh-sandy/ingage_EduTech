// Builds every service once and passes the ones each needs (business logic layer).
import { createMailer } from './mail.service.js';
import { createAuthService } from './auth.service.js';
import { createS3Service } from './s3.service.js';
import { createCourseService } from './course.service.js';
import { createDataService } from './data.service.js';
import { createRpcService } from './rpc.service.js';
import { createStorageService } from './storage.service.js';
import { createPaymentService } from './payment.service.js';
import { createChatService } from './chat.service.js';
import { createFormService } from './form.service.js';

export function createServices({ config, mailer = createMailer(config) }) {
  const auth = createAuthService({ config, mailer });
  const s3 = createS3Service(config);
  const courses = createCourseService({ config, s3 });
  const payments = createPaymentService({ config });
  return {
    mailer, auth, s3, courses, payments,
    forms: createFormService({ config, mailer, payments }),
    data: createDataService({ courses }),
    rpc: createRpcService(),
    storage: createStorageService({ config }),
    chat: createChatService({ config, auth }),
  };
}
