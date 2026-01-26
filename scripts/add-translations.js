import { readFileSync, writeFileSync } from 'fs';

// Read EN file
const enPath = 'd:/transportio/src/i18n/locales/en.json';
const enData = JSON.parse(readFileSync(enPath, 'utf8'));

// Add messages section
if (!enData.admin.messages) {
    enData.admin.messages = {
        "title": "Messages",
        "name": "Name",
        "email": "Email",
        "phone": "Phone",
        "message": "Message",
        "date": "Date",
        "status": "Status",
        "read": "Read",
        "unread": "Unread",
        "noMessages": "No messages found",
        "view": "View",
        "deleteTitle": "Delete Message",
        "deleteMessage": "Are you sure you want to delete this message?",
        "messageDetails": "Message Details",
        "replyWhatsApp": "Reply via WhatsApp",
        "replyEmail": "Reply via Email",
        "replyMessage": "Hello! Thank you for contacting Harpy Eagle."
    };
}

// Add logout
if (!enData.admin.logout) {
    enData.admin.logout = "Logout";
}

// Add contact form messages
if (!enData.contact) {
    enData.contact = {};
}
if (!enData.contact.form) {
    enData.contact.form = {
        "successMessage": "Message sent successfully! We will contact you soon.",
        "errorMessage": "Failed to send message. Please try again."
    };
}

// Write EN file
writeFileSync(enPath, JSON.stringify(enData, null, 4), 'utf8');
console.log('✅ Updated EN translations');

// Read AR file
const arPath = 'd:/transportio/src/i18n/locales/ar.json';
const arData = JSON.parse(readFileSync(arPath, 'utf8'));

// Add messages section
if (!arData.admin.messages) {
    arData.admin.messages = {
        "title": "الرسائل",
        "name": "الاسم",
        "email": "البريد الإلكتروني",
        "phone": "الهاتف",
        "message": "الرسالة",
        "date": "التاريخ",
        "status": "الحالة",
        "read": "مقروءة",
        "unread": "غير مقروءة",
        "noMessages": "لا توجد رسائل",
        "view": "عرض",
        "deleteTitle": "حذف الرسالة",
        "deleteMessage": "هل أنت متأكد من حذف هذه الرسالة؟",
        "messageDetails": "تفاصيل الرسالة",
        "replyWhatsApp": "الرد عبر واتساب",
        "replyEmail": "الرد عبر البريد",
        "replyMessage": "مرحباً! شكراً لتواصلك مع Harpy Eagle."
    };
}

// Add logout
if (!arData.admin.logout) {
    arData.admin.logout = "تسجيل الخروج";
}

// Add contact form messages
if (!arData.contact) {
    arData.contact = {};
}
if (!arData.contact.form) {
    arData.contact.form = {
        "successMessage": "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.",
        "errorMessage": "فشل إرسال الرسالة. يرجى المحاولة مرة أخرى."
    };
}

// Write AR file
writeFileSync(arPath, JSON.stringify(arData, null, 4), 'utf8');
console.log('✅ Updated AR translations');

console.log('\n🎉 All translations updated successfully!');
