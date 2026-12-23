// Shared TypeScript contract types for the KLERK JSON API (/api/v1, api/openapi.yaml).
// Shapes match backend/apps/core/present.py and view JSON responses.

export type CurrencyCode = 'T' | 'R';
export type PatientStatus = 'active' | 'pending' | 'archived';
export type PatientSex = 'female' | 'male';
export type VisitStatus = 'scheduled' | 'done' | 'cancelled';
export type PaymentKind = 'payment' | 'refund' | 'move_out' | 'move_in';
export type DiscountKind = 'percent' | 'amount' | '';

// ---------------------------------------------------------------- primitives

export interface MoneyValue {
  rial: number;
  display: string;
  input: string;
}

export interface JalaliDateParts {
  weekday: number;
  day: number;
  month: number;
  year: number;
}

export interface JalaliDate {
  iso: string;
  input: string;
  long: string;
  short: string;
  parts?: JalaliDateParts;
}

export interface JalaliDateTime {
  iso: string;
  text: string;
}

export interface QtyValue {
  value: string;
  text: string;
  display: string;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  pages: number;
}

export interface ApiErrorPayload {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
    [extra: string]: unknown;
  };
}

export interface OkResponse {
  ok: true;
}

// ---------------------------------------------------------------- auth & users

export interface Perms {
  areas: Record<string, number>;
  flags: string[];
}

export interface MePayload {
  id: number;
  username: string;
  displayName: string;
  owner: boolean;
  roleLabel: string;
  perms: Perms;
  siteName: string;
  currency: CurrencyCode;
  smsOn: boolean;
  smsDefaultLead: string;
  patientCount: number;
  theme: string;
  systemProblems?: string[];
  diagOn?: boolean;
  shrinkImages?: boolean;
}

export interface AppConfigPayload {
  siteName: string;
  theme: string;
  signedIn?: boolean;
}

export interface ContactPayload {
  contact: {
    name: string;
    phone: string;
    phoneShown: string;
    email: string;
  };
  siteName: string;
}

export interface UserRow {
  id: number;
  username: string;
  displayName: string;
  owner: boolean;
  active: boolean;
  createdAt: string;
  createdAtJalali: string;
  label: string;
}

export interface UsersListResponse {
  data: UserRow[];
  presets: Record<string, string>;
}

export interface AuditRow {
  id: number;
  ts: string;
  tsJalali: string;
  action: string;
  actionLabel: string;
  patientId: number | null;
  code: string | null;
  detail: string | null;
  username: string | null;
  displayName: string | null;
}

export interface AuditListResponse {
  data: AuditRow[];
  pagination: Pagination;
  users: Array<{ id: number; username: string; displayName: string }>;
  actions: Record<string, string>;
  filters: { user: string; action: string; patient: string };
  patientNote: string | null;
}

// ---------------------------------------------------------------- patients

export interface PatientSummary {
  id?: number;
  code: string;
  firstName: string;
  lastName: string;
  birthDate?: JalaliDate | null;
  age?: number | null;
  sex?: PatientSex | '' | null;
  sexLabel?: string;
  status?: PatientStatus;
  statusLabel?: string;
  statusChip?: string;
  updatedAt?: JalaliDateTime | null;
  updatedDay?: JalaliDate | null;
  hasPhoto?: boolean;
}

export interface MedicationRow {
  id: number;
  name: string;
  dosage: string | null;
  frequency: string | null;
}

export interface PatientLastSms {
  kindText: string;
  statusText: string;
  chip: string;
}

export interface PatientDetail {
  patient: PatientSummary & {
    fatherName?: string | null;
    nationalId?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    city?: string | null;
    emergencyName?: string | null;
    emergencyPhone?: string | null;
    emergencyRelation?: string | null;
    insuranceName?: string | null;
    insuranceNumber?: string | null;
    visitReason?: string | null;
    referral?: string | null;
    bloodType?: string | null;
    allergies?: string | null;
    conditions?: string | null;
    medicalNotes?: string | null;
    heightCm?: string | null;
    weightKg?: string | null;
    bloodPressure?: string | null;
    smsOptout?: boolean;
    photo?: boolean;
    createdAt?: JalaliDateTime | null;
    createdDay?: JalaliDate | null;
    discKind?: DiscountKind | null;
    discValue?: number | null;
    discText?: string | null;
    discInput?: string;
  };
  hasPhoto: boolean;
  photoError?: string | null;
  medications: MedicationRow[];
  customInfo: Array<{ label: string; text: string }>;
  files?: DocumentRow[];
  folders?: FolderRow[];
  unfiledCount?: number;
  visits?: {
    next: VisitSummary | null;
    upcoming: VisitSummary[];
    rest: VisitSummary[];
  };
  balance?: {
    remaining: MoneyValue;
    credit: MoneyValue;
  };
  physio?: {
    courses: PhysioCourseRow[];
  };
  lastSms?: PatientLastSms | null;
}

export interface PatientListResponse {
  data: PatientSummary[];
  pagination: Pagination;
  filters: {
    q: string;
    status: string;
    sex: string;
    sort: string;
  };
}

export interface CustomChoice {
  id: number;
  label: string;
  hidden?: boolean;
}

export interface CustomBox {
  id: number;
  type: 'short_text' | 'long_text' | 'number' | 'date' | 'choice' | 'yes_no';
  label: string;
  choices: CustomChoice[];
  full?: boolean;
}

export interface FormLayoutBoxRef {
  id: string;
  req?: boolean;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}

export interface FormLayoutCard {
  id: string;
  label?: string;
  boxes: FormLayoutBoxRef[];
}

export interface FormLayoutPayload {
  layout: { v: number; cards: FormLayoutCard[] };
  catalogue: { cards: unknown[]; boxes: Record<string, unknown>; types: unknown[] };
  customBoxes: CustomBox[];
  usedBoxes: string[];
  usedChoices: Record<string, number[]>;
  hasPrevious: boolean;
  taken: string[];
  limits: Record<string, number>;
}

export interface PatientFormPayload {
  patient: PatientSummary | null;
  values: Record<string, string | boolean | null>;
  layout: { v: number; cards: FormLayoutCard[] };
  builtin: { cards: unknown[]; boxes: Record<string, unknown> };
  customBoxes: Record<string, CustomBox>;
  suggestions: Record<string, string[]>;
  nextCode?: string;
  newFilesMax: number;
  categories: Record<string, string>;
  statuses: Record<string, string>;
  sexes: Record<string, string>;
  bloodTypes: string[];
  smsOn: boolean;
  leads: Record<string, string>;
}

// ---------------------------------------------------------------- visits & billing

export interface VisitSummary {
  id: number;
  date: JalaliDate;
  time: string;
  until: string;
  durationMin: number;
  reason: string | null;
  notes?: string | null;
  doctorNote?: string | null;
  status: VisitStatus;
  overdue?: boolean;
  ongoing?: boolean;
  reminderLead?: string | null;
  reminder?: { status: string; reason: string | null; due: JalaliDateTime } | null;
  discKind?: DiscountKind | null;
  discValue?: number | null;
  discText?: string | null;
  patient?: PatientSummary;
}

export interface BillLineRow {
  id: number;
  kind: 'service' | 'item';
  name: string;
  qty: QtyValue;
  unitPrice: MoneyValue;
  overridePrice: MoneyValue | null;
  discKind: DiscountKind | null;
  discValue: number | null;
  discText: string | null;
  gross: MoneyValue;
  disc: MoneyValue;
  net: MoneyValue;
}

export interface PaymentRow {
  id: number;
  amount: MoneyValue;
  kind: PaymentKind;
  kindLabel: string;
  paidOn: JalaliDate;
  method: string | null;
  methodId?: number | null;
  account: string | null;
  accountId?: number | null;
  note: string | null;
  who?: string | null;
  moveId?: number | null;
  otherDate?: JalaliDate | null;
  visitId?: number;
  visitDate?: JalaliDate;
  patient?: PatientSummary;
}

export interface BillPayload {
  lines: BillLineRow[];
  payments: PaymentRow[];
  cancelled: boolean;
  gross: MoneyValue;
  lineDisc: MoneyValue;
  subtotal: MoneyValue;
  billDisc: MoneyValue;
  discount: MoneyValue;
  owed: MoneyValue;
  paid: MoneyValue;
  remaining: MoneyValue;
  credit: MoneyValue;
}

export interface VisitPagePayload {
  visit: VisitSummary;
  patient: PatientSummary & { discKind?: DiscountKind | null; discValue?: number | null };
  number: number;
  today: string;
  notice?: string | null;
  bill?: BillPayload;
  targets?: Array<{ id: number; date: JalaliDate; time: string }>;
  methods?: Array<{ id: number; name: string; defaultAccount: number | null }>;
  accounts?: Array<{ id: number; name: string }>;
  catalog?: Array<{
    id: number;
    kind: 'service' | 'item';
    name: string;
    price: MoneyValue;
    fixed: boolean;
    usable?: QtyValue;
  }>;
}

export interface DayBookingRow {
  id?: number;
  start: number;
  end: number;
  time: string;
  until: string;
  name?: string;
  status: VisitStatus;
  fromYesterday?: boolean;
}

export interface DayBookingsPayload {
  date: JalaliDate;
  input: string;
  today: JalaliDate;
  bookings: DayBookingRow[];
}

// ---------------------------------------------------------------- finance

export interface FinanceAccountRow {
  id: number;
  name: string;
  active: boolean;
  used: boolean;
  defaultMethods?: Array<{ id: number; name: string }>;
}

export interface FinanceMethodRow {
  id: number;
  name: string;
  defaultAccount: number | null;
  active: boolean;
  used: boolean;
}

export interface CatalogRow {
  id: number;
  kind: 'service' | 'item';
  name: string;
  salePrice: MoneyValue;
  purchaseCost: MoneyValue | null;
  fixed: boolean;
  active: boolean;
  lowWarn: QtyValue | null;
  lowCrit: QtyValue | null;
  used: boolean;
}

export interface FinanceSettingsPayload {
  settings: {
    currency: CurrencyCode;
    lowWarn: QtyValue;
    lowCrit: QtyValue;
    clinicName: string;
    clinicAddress: string;
    clinicPhone: string;
  };
  catalog: CatalogRow[];
  methods: FinanceMethodRow[];
  accounts: FinanceAccountRow[];
}

export interface FinanceChartBar {
  label: string;
  value: number;
  title?: string;
  highlight?: boolean;
  day?: JalaliDate;
  money?: MoneyValue;
}

export interface FinanceOverviewPayload {
  figures: {
    today: { total: MoneyValue; count: number };
    week: { total: MoneyValue; count: number };
    month: { total: MoneyValue; count: number };
    remaining: MoneyValue;
    credit: MoneyValue;
  };
  monthName: string;
  currency: CurrencyCode;
  charts: {
    daily: FinanceChartBar[];
    monthly: FinanceChartBar[];
    source: FinanceChartBar[];
    top: FinanceChartBar[];
    usage: FinanceChartBar[] | null;
  };
  billDisc: MoneyValue;
}

export interface FinancePaymentsPayload {
  data: PaymentRow[];
  pagination: Pagination;
  sum: {
    n: number;
    total: MoneyValue;
    income: MoneyValue;
  };
  filters: {
    from: string;
    to: string;
    method: number | '';
    account: number | '';
    kind: PaymentKind | '';
  };
  methods: Array<{ id: number; name: string }>;
  accounts: Array<{ id: number; name: string }>;
  kinds: Record<PaymentKind, string>;
}

export interface FinancePayPayload {
  q: string;
  found: Array<{ code: string; firstName: string; lastName: string; phone: string | null }>;
  patient: PatientSummary | null;
  visits: Array<{
    id: number;
    date: JalaliDate;
    time: string;
    status: VisitStatus;
    number: number;
    bill: BillPayload;
  }>;
  chosen: number;
  methods: Array<{ id: number; name: string; defaultAccount: number | null }>;
  accounts: Array<{ id: number; name: string }>;
  today: string;
}

// ---------------------------------------------------------------- documents & folders

export interface DocumentRow {
  filename: string;
  size: number;
  modified: JalaliDateTime;
  ext: string;
  image: boolean;
  category: string | null;
  categoryLabel: string;
  title: string | null;
  docDate: JalaliDate | null;
  notes: string | null;
  folder: number | null;
}

export interface FolderRow {
  id: number;
  name: string;
  count: number;
}

export interface DocumentsPagePayload {
  patient: PatientSummary;
  category: string;
  q: string;
  folder: string;
  docs: DocumentRow[];
  folders: FolderRow[];
  unfiledCount: number;
}

// ---------------------------------------------------------------- storage

export interface StockItemRow {
  id: number;
  name: string;
  usable: QtyValue;
  nextExpiry: JalaliDate | null;
  low: 'crit' | 'warn' | null;
  expiry: 'expired' | 'crit' | 'warn' | null;
  salePrice?: MoneyValue;
}

export interface LotRow {
  id: number;
  receivedOn: JalaliDate;
  qtyIn: QtyValue;
  remaining: QtyValue;
  expiresOn: JalaliDate | null;
  unitCost?: MoneyValue | null;
  level: 'expired' | 'crit' | 'warn' | null;
}

export interface StockMoveRow {
  id: number;
  qty: QtyValue;
  reason: string;
  reasonLabel: string;
  lineId: number | null;
  note: string;
  who: string | null;
  ts: JalaliDateTime;
  expiresOn: JalaliDate | null;
  lotId: number | null;
}

export interface StockItemDetailPayload {
  item: StockItemRow;
  usable: QtyValue;
  lots: LotRow[];
  moves: StockMoveRow[];
  settings: { lowWarn: QtyValue; lowCrit: QtyValue };
}

// ---------------------------------------------------------------- physio

export interface PhysioSessionRow {
  number: number;
  date: JalaliDate;
}

export interface PhysioCourseRow {
  id: number;
  sessions: number;
  done: number;
  finished: boolean;
  createdAt: JalaliDateTime;
  createdDay: JalaliDate;
  dates: JalaliDate[];
}

export interface PhysioListItem {
  code: string;
  firstName: string;
  lastName: string;
  courseId: number;
  sessions: number;
  done: number;
  dates: JalaliDate[];
  last: JalaliDate | null;
  since: JalaliDate;
  idle: boolean;
  hasPhoto?: boolean;
}

export interface PhysioListPayload {
  data: PhysioListItem[];
  pagination: Pagination;
  q: string;
  canEdit: boolean;
}

// ---------------------------------------------------------------- sms

export interface SmsReadyState {
  on: boolean;
  hasKey: boolean;
  notReady: string | null;
  balance: number | null;
  balanceAt: JalaliDateTime | null;
}

export interface SmsLogRow {
  id: number;
  kind: string;
  kindLabel: string;
  status: string;
  statusLabel: string;
  statusChip: string;
  reason: string | null;
  phone: string;
  body: string;
  attempts: number;
  due: JalaliDateTime | null;
  sentAt: JalaliDateTime | null;
  createdAt: JalaliDateTime;
  patient: PatientSummary | null;
}

export interface SmsListPayload {
  data: SmsLogRow[];
  pagination: Pagination;
  status: string;
  kind: string;
  kinds: Record<string, string>;
  statuses: Record<string, string>;
  ready: SmsReadyState;
}

export interface SmsSettingsPayload {
  settings: {
    smsEnabled: boolean;
    smsLine: string;
    smsLead: string;
    smsHour: number;
    smsTemplate: string;
    smsBalance: number | null;
    smsBalanceAt: JalaliDateTime | null;
    smsAlertPhone?: string;
    smsLowThreshold?: number;
  };
  planned: number;
  leads: Record<string, string>;
  canKey: boolean;
  sample: string;
  tokensSample: Record<string, string>;
  ready: SmsReadyState;
  defaultTemplate: string;
  testNotices: Record<string, string>;
  key?: { hint: string; usable: boolean; updatedAt: JalaliDateTime | null } | null;
}

export interface SmsBulkPayload {
  saved: Array<{ id: number; name: string }>;
  ready: SmsReadyState;
  bulkMax: number;
}

// ---------------------------------------------------------------- search

export interface SearchFieldDef {
  key: string;
  type: 'text' | 'number' | 'date' | 'enum';
  label: string;
  ops: string[];
  hidden?: boolean;
  choices?: Array<{ value: string; label: string }>;
  custom?: boolean;
}

export interface SearchFieldsPayload {
  fields: SearchFieldDef[];
  operators: Record<string, string>;
  maxRules: number;
  statusKeys: string[];
}

export interface SavedSearchRow {
  id: number;
  name: string;
  owner: string;
  mine: boolean;
  created: JalaliDate;
}

export interface SearchResponsePayload {
  query: Record<string, unknown>;
  summary: string;
  params: Record<string, string>;
  results?: {
    data: PatientSummary[];
    pagination: Pagination;
  };
}

// ---------------------------------------------------------------- data io

export interface ImportJobPayload {
  id: number;
  status: 'queued' | 'running' | 'done' | 'failed';
  fileName: string;
  total: number;
  done: number;
  pending: number;
  inserted: number;
  skipped: number;
  failed: Array<{ line: number; message: string }>;
  skippedRows: Array<{ line: number; message: string }>;
  createdAt: JalaliDateTime;
  finishedAt: JalaliDateTime | null;
  workerAlive: boolean;
}

export interface ImportPreviewPayload {
  token: string;
  fileName: string;
  size: number;
  total: number;
  counts: { valid: number; invalid: number; duplicate: number };
  rows: Array<Record<string, unknown>>;
}

export interface DataPagePayload {
  templateColumns: string[];
  maxRows: number;
  statuses: Record<string, string>;
  lastImport: ImportJobPayload | null;
}

// ---------------------------------------------------------------- dashboard

export interface DashboardGridItem {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'widget' | 'tile';
  locked: boolean;
  label?: string;
  data?: unknown;
  href?: string;
  icon?: string;
  title?: string;
  text?: string;
}

export interface DashboardPayload {
  editing: boolean;
  layout: { v: 2; items: Array<{ id: string; x: number; y: number; w: number; h: number }> };
  grid: { cols: number; items: DashboardGridItem[] };
  hasPrevious: boolean;
  total: number;
  counts: Record<string, number>;
  catalogue?: Array<{
    id: string;
    kind: 'widget' | 'tile';
    label: string;
    icon?: string;
    min: [number, number];
    max: [number, number];
  }>;
  removed?: string[];
}

// ---------------------------------------------------------------- diagnostics

export interface DiagnosticsTokenPayload {
  on: boolean;
  token?: string;
  expires: string | null;
  expiresText: string | null;
  created: string | null;
  lastRead: { at: string; atText: string; ip: string } | null;
}

export interface DiagnosticsSpecsPayload {
  version: string;
  image: string;
  python: string;
  django: string;
  mysql: string;
  kernel: string;
  machine: string;
  os_image: string;
  time_zone: string;
  container: Record<string, unknown>;
  host_cpus: number;
  data_dir_bytes: number;
}

export interface DiagnosticsStatsPayload {
  time: string;
  container: Record<string, unknown>;
  host: Record<string, unknown>;
  process: Record<string, unknown>;
  disk: Record<string, unknown>;
  mysql: { reachable: boolean; status: Record<string, unknown>; variables: Record<string, unknown> };
  errors_last_5_min: number;
  warnings: string[];
}

export interface DiagnosticsErrorsPayload {
  items: Array<{
    fingerprint: string;
    count: number;
    first_seen: string;
    last_seen: string;
    sample: Record<string, unknown>;
  }>;
  next: string | null;
  gap: boolean;
}

export interface DiagnosticsLogsPayload {
  items: Array<{
    ts: string;
    id: string;
    process: string;
    level: string;
    logger: string;
    msg?: string;
    route?: string;
  }>;
  next: string | null;
  gap: boolean;
}
