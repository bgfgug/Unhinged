import { faker } from '@faker-js/faker';

// Seed for deterministic results
faker.seed(42);

// ─── Test Catalog ──────────────────────────────────────────
const categories = [
  { id: 'cat-001', name: 'Hematology', description: 'Complete blood analysis', testCount: 3, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'cat-002', name: 'Biochemistry', description: 'Metabolic and organ function tests', testCount: 4, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'cat-003', name: 'Microbiology', description: 'Culture and sensitivity', testCount: 2, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'cat-004', name: 'Immunology', description: 'Immune system markers', testCount: 2, createdAt: '2024-01-01T00:00:00Z' },
  { id: 'cat-005', name: 'Endocrinology', description: 'Hormone level tests', testCount: 3, createdAt: '2024-01-01T00:00:00Z' },
];

const tests = [
  { id: 'tst-001', name: 'Complete Blood Count', code: 'CBC', categoryId: 'cat-001', categoryName: 'Hematology', sampleType: 'BLOOD', price: 25, turnaroundTime: '4h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-001', name: 'Hemoglobin', unit: 'g/dL', referenceMin: 12, referenceMax: 17, referenceRange: '12-17 g/dL', criticalMin: 7, criticalMax: 20, dataType: 'numeric' as const },
      { id: 'p-002', name: 'WBC Count', unit: '×10³/μL', referenceMin: 4, referenceMax: 11, referenceRange: '4-11 ×10³/μL', criticalMin: 2, criticalMax: 30, dataType: 'numeric' as const },
      { id: 'p-003', name: 'Platelet Count', unit: '×10³/μL', referenceMin: 150, referenceMax: 400, referenceRange: '150-400 ×10³/μL', criticalMin: 50, criticalMax: 1000, dataType: 'numeric' as const },
      { id: 'p-004', name: 'RBC Count', unit: '×10⁶/μL', referenceMin: 4.5, referenceMax: 5.5, referenceRange: '4.5-5.5 ×10⁶/μL', dataType: 'numeric' as const },
    ] },
  { id: 'tst-002', name: 'ESR', code: 'ESR', categoryId: 'cat-001', categoryName: 'Hematology', sampleType: 'BLOOD', price: 10, turnaroundTime: '2h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-005', name: 'ESR 1st Hour', unit: 'mm/hr', referenceMin: 0, referenceMax: 20, referenceRange: '0-20 mm/hr', dataType: 'numeric' as const },
    ] },
  { id: 'tst-003', name: 'Blood Grouping', code: 'BG', categoryId: 'cat-001', categoryName: 'Hematology', sampleType: 'BLOOD', price: 15, turnaroundTime: '1h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-006', name: 'Blood Group', unit: '', referenceRange: 'A/B/AB/O', dataType: 'select' as const, options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
    ] },
  { id: 'tst-004', name: 'Liver Function Test', code: 'LFT', categoryId: 'cat-002', categoryName: 'Biochemistry', sampleType: 'SERUM', price: 45, turnaroundTime: '6h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-007', name: 'Total Bilirubin', unit: 'mg/dL', referenceMin: 0.1, referenceMax: 1.2, referenceRange: '0.1-1.2 mg/dL', criticalMax: 15, dataType: 'numeric' as const },
      { id: 'p-008', name: 'SGPT (ALT)', unit: 'U/L', referenceMin: 7, referenceMax: 56, referenceRange: '7-56 U/L', dataType: 'numeric' as const },
      { id: 'p-009', name: 'SGOT (AST)', unit: 'U/L', referenceMin: 10, referenceMax: 40, referenceRange: '10-40 U/L', dataType: 'numeric' as const },
      { id: 'p-010', name: 'Alkaline Phosphatase', unit: 'U/L', referenceMin: 44, referenceMax: 147, referenceRange: '44-147 U/L', dataType: 'numeric' as const },
    ] },
  { id: 'tst-005', name: 'Renal Function Test', code: 'RFT', categoryId: 'cat-002', categoryName: 'Biochemistry', sampleType: 'SERUM', price: 40, turnaroundTime: '6h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-011', name: 'Creatinine', unit: 'mg/dL', referenceMin: 0.7, referenceMax: 1.3, referenceRange: '0.7-1.3 mg/dL', criticalMax: 10, dataType: 'numeric' as const },
      { id: 'p-012', name: 'BUN', unit: 'mg/dL', referenceMin: 7, referenceMax: 20, referenceRange: '7-20 mg/dL', dataType: 'numeric' as const },
      { id: 'p-013', name: 'Uric Acid', unit: 'mg/dL', referenceMin: 3.4, referenceMax: 7, referenceRange: '3.4-7.0 mg/dL', dataType: 'numeric' as const },
    ] },
  { id: 'tst-006', name: 'Blood Glucose', code: 'GLU', categoryId: 'cat-002', categoryName: 'Biochemistry', sampleType: 'BLOOD', price: 12, turnaroundTime: '1h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-014', name: 'Fasting Blood Sugar', unit: 'mg/dL', referenceMin: 70, referenceMax: 100, referenceRange: '70-100 mg/dL', criticalMin: 40, criticalMax: 500, dataType: 'numeric' as const },
    ] },
  { id: 'tst-007', name: 'Lipid Profile', code: 'LIPID', categoryId: 'cat-002', categoryName: 'Biochemistry', sampleType: 'SERUM', price: 50, turnaroundTime: '6h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-015', name: 'Total Cholesterol', unit: 'mg/dL', referenceMin: 0, referenceMax: 200, referenceRange: '<200 mg/dL', dataType: 'numeric' as const },
      { id: 'p-016', name: 'HDL', unit: 'mg/dL', referenceMin: 40, referenceMax: 60, referenceRange: '>40 mg/dL', dataType: 'numeric' as const },
      { id: 'p-017', name: 'LDL', unit: 'mg/dL', referenceMin: 0, referenceMax: 100, referenceRange: '<100 mg/dL', dataType: 'numeric' as const },
      { id: 'p-018', name: 'Triglycerides', unit: 'mg/dL', referenceMin: 0, referenceMax: 150, referenceRange: '<150 mg/dL', dataType: 'numeric' as const },
    ] },
  { id: 'tst-008', name: 'Urine Culture', code: 'UC', categoryId: 'cat-003', categoryName: 'Microbiology', sampleType: 'URINE', price: 35, turnaroundTime: '48h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-019', name: 'Organism', unit: '', referenceRange: 'No growth', dataType: 'text' as const },
      { id: 'p-020', name: 'Colony Count', unit: 'CFU/mL', referenceRange: '<100,000 CFU/mL', dataType: 'text' as const },
    ] },
  { id: 'tst-009', name: 'Blood Culture', code: 'BC', categoryId: 'cat-003', categoryName: 'Microbiology', sampleType: 'BLOOD', price: 55, turnaroundTime: '72h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-021', name: 'Organism', unit: '', referenceRange: 'No growth', dataType: 'text' as const },
      { id: 'p-022', name: 'Sensitivity', unit: '', referenceRange: 'N/A', dataType: 'text' as const },
    ] },
  { id: 'tst-010', name: 'CRP', code: 'CRP', categoryId: 'cat-004', categoryName: 'Immunology', sampleType: 'SERUM', price: 20, turnaroundTime: '4h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-023', name: 'CRP Level', unit: 'mg/L', referenceMin: 0, referenceMax: 10, referenceRange: '<10 mg/L', dataType: 'numeric' as const },
    ] },
  { id: 'tst-011', name: 'ANA', code: 'ANA', categoryId: 'cat-004', categoryName: 'Immunology', sampleType: 'SERUM', price: 60, turnaroundTime: '24h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-024', name: 'ANA Titer', unit: '', referenceRange: 'Negative', dataType: 'text' as const },
    ] },
  { id: 'tst-012', name: 'Thyroid Function Test', code: 'TFT', categoryId: 'cat-005', categoryName: 'Endocrinology', sampleType: 'SERUM', price: 55, turnaroundTime: '8h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-025', name: 'TSH', unit: 'mIU/L', referenceMin: 0.4, referenceMax: 4.0, referenceRange: '0.4-4.0 mIU/L', criticalMax: 100, dataType: 'numeric' as const },
      { id: 'p-026', name: 'Free T4', unit: 'ng/dL', referenceMin: 0.8, referenceMax: 1.8, referenceRange: '0.8-1.8 ng/dL', dataType: 'numeric' as const },
      { id: 'p-027', name: 'Free T3', unit: 'pg/mL', referenceMin: 2.3, referenceMax: 4.2, referenceRange: '2.3-4.2 pg/mL', dataType: 'numeric' as const },
    ] },
  { id: 'tst-013', name: 'HbA1c', code: 'HBA1C', categoryId: 'cat-005', categoryName: 'Endocrinology', sampleType: 'BLOOD', price: 30, turnaroundTime: '4h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-028', name: 'HbA1c', unit: '%', referenceMin: 4, referenceMax: 5.6, referenceRange: '4.0-5.6%', criticalMax: 14, dataType: 'numeric' as const },
    ] },
  { id: 'tst-014', name: 'Cortisol', code: 'CORT', categoryId: 'cat-005', categoryName: 'Endocrinology', sampleType: 'SERUM', price: 40, turnaroundTime: '8h', isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z',
    parameters: [
      { id: 'p-029', name: 'Cortisol (AM)', unit: 'μg/dL', referenceMin: 6, referenceMax: 23, referenceRange: '6-23 μg/dL', dataType: 'numeric' as const },
    ] },
];

// ─── Patients & Doctors ────────────────────────────────────
const patients = Array.from({ length: 30 }, (_, i) => ({
  id: `pat-${String(i + 1).padStart(3, '0')}`,
  name: faker.person.fullName(),
}));

const doctors = [
  { id: 'doc-001', name: 'Dr. Sarah Johnson' },
  { id: 'doc-002', name: 'Dr. Michael Chen' },
  { id: 'doc-003', name: 'Dr. Emily Rodriguez' },
  { id: 'doc-004', name: 'Dr. James Wilson' },
  { id: 'doc-005', name: 'Dr. Priya Sharma' },
];

// ─── Orders ────────────────────────────────────────────────
const orderStatuses = ['ORDERED', 'SAMPLE_COLLECTED', 'IN_PROCESS', 'COMPLETED', 'VERIFIED', 'RELEASED', 'CANCELLED'] as const;
const priorities = ['ROUTINE', 'URGENT', 'STAT'] as const;

const orders = Array.from({ length: 50 }, (_, i) => {
  const patient = patients[i % patients.length]!;
  const doctor = doctors[i % doctors.length]!;
  const statusIdx = i < 8 ? 0 : i < 16 ? 1 : i < 24 ? 2 : i < 32 ? 3 : i < 38 ? 4 : i < 44 ? 5 : 6;
  const orderTests = faker.helpers.arrayElements(tests, { min: 1, max: 3 });
  const createdDate = faker.date.recent({ days: 14 });

  return {
    id: `ord-${String(i + 1).padStart(3, '0')}`,
    orderId: `ORD-${String(2024000 + i + 1)}`,
    patientId: patient.id,
    patientName: patient.name,
    doctorId: doctor.id,
    doctorName: doctor.name,
    tests: orderTests.map((t) => ({
      testId: t.id, testName: t.name, testCode: t.code,
      categoryId: t.categoryId, categoryName: t.categoryName,
    })),
    status: orderStatuses[statusIdx],
    priority: priorities[i % 3],
    clinicalNotes: i % 3 === 0 ? faker.lorem.sentence() : undefined,
    createdAt: createdDate.toISOString(),
    updatedAt: createdDate.toISOString(),
  };
});

// ─── Samples ───────────────────────────────────────────────
const sampleStatuses = ['PENDING', 'COLLECTED', 'RECEIVED', 'IN_PROCESS', 'COMPLETED', 'REJECTED'] as const;
const sampleTypes = ['BLOOD', 'URINE', 'SERUM', 'PLASMA', 'CSF', 'SWAB'] as const;

const samples = orders.flatMap((order, oi) =>
  order.tests.map((test, ti) => {
    const statusIdx = oi < 8 ? 0 : oi < 14 ? 1 : oi < 20 ? 2 : oi < 28 ? 3 : oi < 40 ? 4 : 5;
    const dt = new Date(order.createdAt);
    return {
      id: `smp-${String(oi * 3 + ti + 1).padStart(3, '0')}`,
      barcode: `LAB-${dt.toISOString().slice(0, 10).replace(/-/g, '')}-${String(oi * 3 + ti + 1).padStart(4, '0')}`,
      orderId: order.id,
      patientId: order.patientId,
      patientName: order.patientName,
      sampleType: sampleTypes[ti % sampleTypes.length],
      testName: test.testName,
      testCode: test.testCode,
      status: sampleStatuses[statusIdx],
      collectedAt: statusIdx >= 1 ? new Date(dt.getTime() + 3600000).toISOString() : undefined,
      receivedAt: statusIdx >= 2 ? new Date(dt.getTime() + 7200000).toISOString() : undefined,
      processedAt: statusIdx >= 3 ? new Date(dt.getTime() + 10800000).toISOString() : undefined,
      collectedBy: statusIdx >= 1 ? 'Tech. Amanda' : undefined,
      receivedBy: statusIdx >= 2 ? 'Tech. Brian' : undefined,
      createdAt: order.createdAt,
      updatedAt: order.createdAt,
    };
  })
);

// ─── Results ───────────────────────────────────────────────
const results = orders
  .filter((o) => ['IN_PROCESS', 'COMPLETED', 'VERIFIED', 'RELEASED'].includes(o.status))
  .map((order, ri) => {
    const test = tests.find((t) => t.id === order.tests[0]?.testId) || tests[0]!;
    const status = order.status === 'IN_PROCESS' ? 'PENDING' :
                   order.status === 'COMPLETED' ? 'ENTERED' :
                   order.status === 'VERIFIED' ? 'VERIFIED' : 'RELEASED';
    const sample = samples.find((s) => s.orderId === order.id);

    return {
      id: `res-${String(ri + 1).padStart(3, '0')}`,
      orderId: order.id,
      testId: test.id,
      testName: test.name,
      testCode: test.code,
      patientId: order.patientId,
      patientName: order.patientName,
      doctorName: order.doctorName,
      sampleBarcode: sample?.barcode || 'N/A',
      status,
      parameters: test.parameters.map((p) => {
        const value = p.dataType === 'numeric'
          ? String(faker.number.float({ min: (p.referenceMin || 0) * 0.5, max: (p.referenceMax || 100) * 1.5, fractionDigits: 1 }))
          : p.dataType === 'select' && p.options
            ? faker.helpers.arrayElement(p.options)
            : faker.lorem.word();
        const numValue = parseFloat(value);
        const isAbnormal = p.dataType === 'numeric' && !isNaN(numValue) && (numValue < (p.referenceMin || 0) || numValue > (p.referenceMax || 999));
        const pAny = p as Record<string, unknown>;
        const isCritical = p.dataType === 'numeric' && !isNaN(numValue) && (((pAny['criticalMin'] as number | undefined) != null && numValue < (pAny['criticalMin'] as number)) || ((pAny['criticalMax'] as number | undefined) != null && numValue > (pAny['criticalMax'] as number)));
        return {
          parameterId: p.id,
          parameterName: p.name,
          value,
          unit: p.unit,
          referenceMin: (pAny['referenceMin'] as number | undefined),
          referenceMax: (pAny['referenceMax'] as number | undefined),
          referenceRange: p.referenceRange,
          isCritical: !!isCritical,
          isAbnormal: !!isAbnormal,
          source: ri % 5 === 0 ? 'MACHINE' as const : 'MANUAL' as const,
          machineName: ri % 5 === 0 ? 'Sysmex XN-1000' : undefined,
          importedAt: ri % 5 === 0 ? new Date().toISOString() : undefined,
        };
      }),
      enteredBy: status !== 'PENDING' ? 'Tech. Amanda' : undefined,
      verifiedBy: ['VERIFIED', 'RELEASED'].includes(status) ? 'Dr. Sarah Johnson' : undefined,
      enteredAt: status !== 'PENDING' ? new Date().toISOString() : undefined,
      verifiedAt: ['VERIFIED', 'RELEASED'].includes(status) ? new Date().toISOString() : undefined,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  });

// ─── Critical Results ──────────────────────────────────────
const criticalResults = results
  .flatMap((r) =>
    r.parameters
      .filter((p) => p.isCritical)
      .map((p, ci) => ({
        id: `crit-${r.id}-${ci}`,
        orderId: r.orderId,
        testName: r.testName,
        parameterName: p.parameterName,
        value: p.value,
        referenceRange: p.referenceRange,
        patientName: r.patientName,
        acknowledgedAt: ci % 3 === 0 ? new Date().toISOString() : undefined,
        acknowledgedBy: ci % 3 === 0 ? 'Dr. Sarah Johnson' : undefined,
      }))
  );

// ─── Reports ───────────────────────────────────────────────
const reports = results
  .filter((r) => ['VERIFIED', 'RELEASED'].includes(r.status))
  .map((r, ri) => ({
    id: `rpt-${String(ri + 1).padStart(3, '0')}`,
    orderId: r.orderId,
    patientId: r.patientId,
    patientName: r.patientName,
    doctorName: r.doctorName,
    tests: [r.testName],
    status: r.status === 'RELEASED' ? 'RELEASED' as const : 'VERIFIED' as const,
    verifiedBy: r.verifiedBy,
    verifiedAt: r.verifiedAt,
    releasedBy: r.status === 'RELEASED' ? 'Dr. Sarah Johnson' : undefined,
    releasedAt: r.status === 'RELEASED' ? new Date().toISOString() : undefined,
    pdfUrl: `/api/lab/reports/rpt-${String(ri + 1).padStart(3, '0')}/pdf`,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  }));

// ─── Audit Entries ─────────────────────────────────────────
const auditActions = ['ORDER_CREATED', 'SAMPLE_COLLECTED', 'SAMPLE_RECEIVED', 'RESULT_ENTERED', 'RESULT_MODIFIED', 'REPORT_VERIFIED', 'REPORT_RELEASED', 'CRITICAL_ACKNOWLEDGED'] as const;

const auditEntries = Array.from({ length: 100 }, (_, i) => ({
  id: `aud-${String(i + 1).padStart(3, '0')}`,
  entityType: i % 3 === 0 ? 'order' : i % 3 === 1 ? 'sample' : 'result',
  entityId: i % 3 === 0 ? orders[i % orders.length]!.id : i % 3 === 1 ? samples[i % samples.length]!.id : results[i % results.length]?.id || 'res-001',
  action: auditActions[i % auditActions.length],
  userId: 'usr-001',
  userName: faker.helpers.arrayElement(['Tech. Amanda', 'Tech. Brian', 'Dr. Sarah Johnson', 'Dr. Michael Chen']),
  oldValue: i % 4 === 0 ? 'PENDING' : undefined,
  newValue: i % 4 === 0 ? 'COLLECTED' : undefined,
  timestamp: faker.date.recent({ days: 7 }).toISOString(),
  ipAddress: '192.168.1.' + faker.number.int({ min: 10, max: 200 }),
}));

// ─── Dashboard ─────────────────────────────────────────────
const dashboardStats = {
  ordersToday: 23,
  pendingSamples: 12,
  pendingVerification: 8,
  criticalResults: criticalResults.filter((c) => !c.acknowledgedAt).length,
  ordersChange: 15,
  samplesChange: -8,
  verificationChange: 22,
  criticalChange: -50,
};

const workloadData = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (6 - i));
  return {
    date: d.toISOString().slice(0, 10),
    orders: faker.number.int({ min: 15, max: 40 }),
    completed: faker.number.int({ min: 10, max: 35 }),
  };
});

// ─── Export ────────────────────────────────────────────────
export const db = {
  categories: [...categories],
  tests: [...tests],
  orders: [...orders],
  samples: [...samples],
  results: [...results],
  criticalResults: [...criticalResults],
  reports: [...reports],
  auditEntries: [...auditEntries],
  dashboardStats,
  workloadData: [...workloadData],
  patients,
  doctors,
};

// Reset function for dev-only seed reset
export function resetDb() {
  faker.seed(42);
  db.categories = [...categories];
  db.tests = [...tests];
  db.orders = [...orders];
  db.samples = [...samples];
  db.results = [...results];
  db.criticalResults = [...criticalResults];
  db.reports = [...reports];
  db.auditEntries = [...auditEntries];
  db.workloadData = [...workloadData];
}
