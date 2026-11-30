import gettingStarted from './docs/gettingStarted';
import admin from './docs/admin';
import reception from './docs/reception';
import doctor from './docs/doctor';
import pharmacyLab from './docs/pharmacyLab';
import roomBillingPatient from './docs/roomBillingPatient';

// Text of the public user guide (pages/docs.jsx).
//
// Every screen entry looks like:
//   { id, title, menu, who, purpose, image, items: [{ n, kind, label, text }], steps: [...], tips: [...] }
// `image` is the file name (without .png) in public/docs/img/. The red numbers drawn on that picture are the
// `n` values of `items` - they are produced by scripts/docs-screenshots, which also writes a manifest
// (docs-manifest.json) listing the controls it numbered, so the two can be checked against each other:
//   node scripts/docs-screenshots/check-docs.mjs

export const DOC_INTRO = {
  title: 'Welcome to MediSoft',
  paragraphs: [
    'MediSoft is a hospital management system. Reception registers patients and books appointments, doctors see their patients, the pharmacy and the laboratory serve the prescriptions, the ward team admits patients to rooms, billing collects payments, and the administrator looks after departments, roles and security. Patients can book and follow their own appointments and bills.',
    'This guide walks through every screen. Each screen has a picture with red numbered boxes around its buttons, dropdowns and text boxes, and a table that explains each number. The pictures use demonstration data only - no real patient information.',
  ],
  access:
    'You only see the menus your role allows, so your own menu may be shorter than the one described here. If a screen in this guide is missing from your menu, your role does not include it - ask your administrator. The guide itself can be opened by anyone, even without logging in.',
};

// a module file exports one section, or an array of sections (pharmacy + laboratory, room + billing + patient pages)
export const DOC_SECTIONS = [gettingStarted, admin, reception, doctor, pharmacyLab, roomBillingPatient].flat();
