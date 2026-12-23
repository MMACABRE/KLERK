// Synthetic mock factories for contract checks and UI development (PLAN T2.3).
// Strictly fake Persian/English data; never real patient data.

import type {
  CurrencyCode,
  DashboardPayload,
  DocumentsPagePayload,
  FinanceSettingsPayload,
  JalaliDate,
  MePayload,
  MoneyValue,
  PatientDetail,
  PatientSummary,
  PhysioListPayload,
  QtyValue,
  VisitPagePayload,
} from './types';

export function mockMoney(rial: number, currency: CurrencyCode = 'T'): MoneyValue {
  const whole = Math.trunc(rial);
  if (currency === 'R') {
    const formatted = whole.toLocaleString('en-US');
    return { rial: whole, display: `${formatted} R`, input: String(whole) };
  }
  const toman = Math.trunc(whole / 10);
  const formatted = toman.toLocaleString('en-US');
  return { rial: whole, display: `${formatted} T`, input: String(toman) };
}

export function mockJalaliDate(overrides: Partial<JalaliDate> = {}): JalaliDate {
  return {
    iso: '2026-04-20',
    input: '1405/01/31',
    long: 'دوشنبه ۳۱ فروردین ۱۴۰۵',
    short: '۱۴۰۵/۰۱/۳۱',
    parts: { weekday: 1, day: 31, month: 1, year: 1405 },
    ...overrides,
  };
}

export function mockQty(value = '1.00', text = '1', display = '۱'): QtyValue {
  return { value, text, display };
}

export function mockMe(overrides: Partial<MePayload> = {}): MePayload {
  return {
    id: 1,
    username: 'demo_admin',
    displayName: 'مدیر آزمایشی',
    owner: true,
    roleLabel: 'مدیر',
    perms: {
      areas: {
        patients: 2,
        documents: 2,
        visits: 2,
        physio: 2,
        storage: 2,
        finance: 2,
        sms: 2,
        pdf: 1,
        data: 1,
        users: 1,
      },
      flags: ['manage_users', 'finance_settings', 'layout', 'patient_code', 'patient_delete'],
    },
    siteName: 'KLERK | کلرک',
    currency: 'T',
    smsOn: false,
    smsDefaultLead: 'd1',
    patientCount: 12,
    theme: '',
    systemProblems: [],
    diagOn: false,
    shrinkImages: true,
    ...overrides,
  };
}

export function mockPatientSummary(overrides: Partial<PatientSummary> = {}): PatientSummary {
  return {
    id: 101,
    code: 'P-000101',
    firstName: 'سارا',
    lastName: 'آزمایشی',
    birthDate: mockJalaliDate({ iso: '1992-05-10', input: '1371/02/20', long: '۲۰ اردیبهشت ۱۳۷۱', short: '۱۳۷۱/۰۲/۲۰' }),
    age: 33,
    sex: 'female',
    sexLabel: 'زن',
    status: 'active',
    statusLabel: 'فعال',
    statusChip: 'ok',
    updatedAt: { iso: '2026-04-20T09:00:00+03:30', text: '۱۴۰۵/۰۱/۳۱ ۰۹:۰۰' },
    updatedDay: mockJalaliDate(),
    hasPhoto: false,
    ...overrides,
  };
}

export function mockPatient(overrides: Partial<PatientDetail> = {}): PatientDetail {
  const base = mockPatientSummary();
  return {
    patient: {
      ...base,
      fatherName: 'فرهاد',
      nationalId: '0011223344',
      phone: '09120000001',
      city: 'تهران',
      smsOptout: false,
      discKind: '',
      discValue: null,
      discText: null,
      discInput: '',
    },
    hasPhoto: false,
    photoError: null,
    medications: [{ id: 1, name: 'داروی آزمایشی', dosage: '500mg', frequency: 'روزی یک بار' }],
    customInfo: [],
    files: [],
    folders: [],
    unfiledCount: 0,
    visits: { next: null, upcoming: [], rest: [] },
    balance: { remaining: mockMoney(0), credit: mockMoney(0) },
    physio: { courses: [] },
    lastSms: null,
    ...overrides,
  };
}

export function mockVisitPage(overrides: Partial<VisitPagePayload> = {}): VisitPagePayload {
  const today = mockJalaliDate();
  const patient = mockPatientSummary();
  return {
    visit: {
      id: 501,
      date: today,
      time: '10:00',
      until: '10:30',
      durationMin: 30,
      reason: 'ویزیت آزمایشی',
      notes: '',
      doctorNote: '',
      status: 'scheduled',
      overdue: false,
      ongoing: false,
      reminderLead: 'd1',
      discKind: null,
      discValue: null,
      discText: null,
      patient,
    },
    patient: { ...patient, discKind: null, discValue: null },
    number: 1,
    today: today.input,
    notice: null,
    bill: {
      lines: [
        {
          id: 10,
          kind: 'service',
          name: 'ویزیت عمومی',
          qty: mockQty('1.00', '1', '۱'),
          unitPrice: mockMoney(5000000),
          overridePrice: null,
          discKind: null,
          discValue: null,
          discText: null,
          gross: mockMoney(5000000),
          disc: mockMoney(0),
          net: mockMoney(5000000),
        },
      ],
      payments: [
        {
          id: 20,
          amount: mockMoney(5000000),
          kind: 'payment',
          kindLabel: 'پرداخت',
          paidOn: today,
          method: 'کارت‌خوان',
          methodId: 1,
          account: 'حساب اصلی',
          accountId: 1,
          note: null,
          who: 'مدیر آزمایشی',
          moveId: null,
          otherDate: null,
        },
      ],
      cancelled: false,
      gross: mockMoney(5000000),
      lineDisc: mockMoney(0),
      subtotal: mockMoney(5000000),
      billDisc: mockMoney(0),
      discount: mockMoney(0),
      owed: mockMoney(5000000),
      paid: mockMoney(5000000),
      remaining: mockMoney(0),
      credit: mockMoney(0),
    },
    targets: [],
    methods: [{ id: 1, name: 'کارت‌خوان', defaultAccount: 1 }],
    accounts: [{ id: 1, name: 'حساب اصلی' }],
    catalog: [{ id: 1, kind: 'service', name: 'ویزیت عمومی', price: mockMoney(5000000), fixed: true }],
    ...overrides,
  };
}

export function mockFinanceSettings(overrides: Partial<FinanceSettingsPayload> = {}): FinanceSettingsPayload {
  return {
    settings: {
      currency: 'T',
      lowWarn: mockQty('5.00', '5', '۵'),
      lowCrit: mockQty('2.00', '2', '۲'),
      clinicName: 'KLERK | کلرک',
      clinicAddress: 'تهران، خیابان آزمایشی',
      clinicPhone: '02100000000',
    },
    catalog: [
      {
        id: 1,
        kind: 'service',
        name: 'ویزیت عمومی',
        salePrice: mockMoney(5000000),
        purchaseCost: null,
        fixed: true,
        active: true,
        lowWarn: null,
        lowCrit: null,
        used: true,
      },
    ],
    methods: [
      { id: 1, name: 'کارت‌خوان', defaultAccount: 1, active: true, used: true },
      { id: 2, name: 'نقد', defaultAccount: 2, active: true, used: false },
    ],
    accounts: [
      { id: 1, name: 'حساب اصلی', active: true, used: true, defaultMethods: [{ id: 1, name: 'کارت‌خوان' }] },
      { id: 2, name: 'صندوق نقد', active: true, used: false, defaultMethods: [{ id: 2, name: 'نقد' }] },
    ],
    ...overrides,
  };
}

export function mockDashboard(overrides: Partial<DashboardPayload> = {}): DashboardPayload {
  return {
    editing: false,
    layout: {
      v: 2,
      items: [
        { id: 'active', x: 0, y: 0, w: 2, h: 1 },
        { id: 'income_today', x: 2, y: 0, w: 2, h: 1 },
      ],
    },
    grid: {
      cols: 8,
      items: [
        { id: 'active', x: 0, y: 0, w: 2, h: 1, kind: 'widget', locked: false, label: 'بیماران فعال', data: { n: 10, total: 12 } },
        { id: 'income_today', x: 2, y: 0, w: 2, h: 1, kind: 'widget', locked: false, label: 'درآمد امروز', data: { total: mockMoney(5000000), count: 1 } },
      ],
    },
    hasPrevious: false,
    total: 12,
    counts: { active: 10, pending: 2, archived: 0 },
    ...overrides,
  };
}

export function mockDocumentsPage(overrides: Partial<DocumentsPagePayload> = {}): DocumentsPagePayload {
  return {
    patient: mockPatientSummary(),
    category: '',
    q: '',
    folder: '',
    docs: [
      {
        filename: 'demo-lab-01.pdf',
        size: 24576,
        modified: { iso: '2026-04-20T09:15:00+03:30', text: '۱۴۰۵/۰۱/۳۱ ۰۹:۱۵' },
        ext: 'pdf',
        image: false,
        category: 'lab',
        categoryLabel: 'آزمایش',
        title: 'آزمایش آزمایشی',
        docDate: mockJalaliDate(),
        notes: '',
        folder: 1,
      },
    ],
    folders: [{ id: 1, name: 'آزمایش‌ها', count: 1 }],
    unfiledCount: 0,
    ...overrides,
  };
}

export function mockPhysioList(overrides: Partial<PhysioListPayload> = {}): PhysioListPayload {
  const today = mockJalaliDate();
  return {
    data: [
      {
        code: 'P-000101',
        firstName: 'سارا',
        lastName: 'آزمایشی',
        courseId: 11,
        sessions: 10,
        done: 3,
        dates: [today],
        last: today,
        since: today,
        idle: false,
        hasPhoto: false,
      },
    ],
    pagination: { page: 1, pageSize: 50, total: 1, pages: 1 },
    q: '',
    canEdit: true,
    ...overrides,
  };
}
