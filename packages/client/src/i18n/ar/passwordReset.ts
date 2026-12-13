export const passwordReset = {
  forgotTitle: "نسيت كلمة المرور؟",
  forgotSubtitle:
    "أدخل البريد الإلكتروني المسجّل في حسابك وسنرسل لك رابطاً لاختيار كلمة مرور جديدة.",
  email: "البريد الإلكتروني",
  emailPlaceholder: "you@example.com",
  sendLink: "أرسل رابط الاستعادة",
  sending: "جارٍ الإرسال...",
  sentTitle: "تحقّق من بريدك",
  sentText:
    "إذا كان لهذا البريد حساب على KinFeast، فرابط الاستعادة في الطريق. يعمل الرابط مرة واحدة وينتهي خلال 15 دقيقة.",
  backToLogin: "العودة لتسجيل الدخول",
  notConfigured:
    "إرسال البريد غير مُهيّأ على الموقع بعد، لذلك لم تُرسل أي رسالة. تواصل معنا بدلاً من ذلك.",
  sendFailed: "تعذّر إرسال البريد. حاول بعد قليل.",
  invalidEmail: "أدخل بريداً إلكترونياً صحيحاً.",
} as const;

export const passwordResetMore = {
  resetTitle: "اختر كلمة مرور جديدة",
  resetSubtitle: "اختر كلمة مرور من 8 أحرف على الأقل.",
  newPassword: "كلمة المرور الجديدة",
  confirmPassword: "تأكيد كلمة المرور الجديدة",
  savePassword: "حفظ كلمة المرور",
  saving: "جارٍ الحفظ...",
  resetDoneTitle: "تم تغيير كلمة المرور",
  resetDoneText: "يمكنك تسجيل الدخول بكلمة المرور الجديدة الآن.",
  resetFailed: "رابط الاستعادة غير صالح أو منتهي. اطلب رابطاً جديداً.",
  passwordShort: "استخدم 8 أحرف على الأقل.",
  passwordsDiffer: "كلمتا المرور غير متطابقتين.",
  missingToken: "الرابط غير مكتمل. افتح الرابط من بريدك مرة أخرى.",
  verifyChecking: "جارٍ تأكيد بريدك...",
  verifyDoneTitle: "تم تأكيد البريد",
  verifyDoneText: "شكراً، تم تأكيد عنوانك.",
  verifyFailedTitle: "تعذّر تأكيد هذا الرابط",
  verifyFailedText:
    "ربما انتهت صلاحيته أو استُخدم من قبل. يمكنك طلب رسالة تأكيد جديدة من إعدادات حسابك.",
  signIn: "تسجيل الدخول",
} as const;
