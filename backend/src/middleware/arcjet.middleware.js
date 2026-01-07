// import aj from '../lib/arcjet.js';
// import { isSpoofedBot } from '@arcjet/inspect';

// export const arcjetProtection = async (req, res, next) => {
//   try {
//     const decision = await aj.protect(req);
//     if (decision.isDenied()) {
//       if (decision.reason.isRateLimit()) {
//         return res.status(429).json({
//           message: 'Too many requests. Please try again later.',
//         });
//       } else if (decision.reason.isBot()) {
//         return res.status(403).json({
//           message: 'Access denied for bots.',
//         });
//       } else {
//         return res.status(403).json({
//           message: 'Access denied by security policy.',
//         });
//       }
//     }
//     if (decision.reason.some(isSpoofedBot)) {
//       return res.status(403).json({
//         error: 'Spoofed bot detected',
//         message: 'Malicious bot detected. Access denied.',
//       });
//     }
//     next();
//   } catch (err) {
//     console.log('Error in Arcjet middleware:', err);
//     next();
//   }
// };

import aj from '../lib/arcjet.js';
import { isSpoofedBot } from '@arcjet/inspect';

export const arcjetProtection = async (req, res, next) => {
  try {
    const decision = await aj.protect(req);

    // 🚫 Denied requests
    if (decision.isDenied()) {
      const reason = decision.reason;

      if (reason.isRateLimit()) {
        return res.status(429).json({
          message: 'Too many requests. Please try again later.',
        });
      }

      if (reason.isBot()) {
        // 🤖 Spoofed bot check
        if (isSpoofedBot(reason)) {
          return res.status(403).json({
            error: 'Spoofed bot detected',
            message: 'Malicious bot detected. Access denied.',
          });
        }

        return res.status(403).json({
          message: 'Access denied for bots.',
        });
      }

      return res.status(403).json({
        message: 'Access denied by security policy.',
      });
    }

    // ✅ Allowed
    next();
  } catch (err) {
    console.error('Error in Arcjet middleware:', err);
    next();
  }
};
