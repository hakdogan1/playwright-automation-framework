// https://qapractice.hakdogan.com/api-testing/

import { test, expect, tc } from '../../fixtures/api';
import { CSV_HEADER } from '../../data/02_api-testing/api.data';
import { reportJobSchema } from '../../data/02_api-testing/schemas';
import { QA_TOKEN } from '../../utils/credentials';
import { logValue } from '../../utils/log';

// The API needs about 2 seconds to make the file

// Positive: wait for the report, then download it
test('user can download a report', { tag: '@functional', annotation: tc('TC-API-011') }, async ({ api }) => {
  // Start the report
  const started = await api.get('/reports/export', { token: QA_TOKEN, params: { format: 'csv' } });
  expect(started.status()).toBe(202);
  const { jobId } = reportJobSchema.parse(await started.json());

  // Wait until the report is ready
  await expect(async () => {
    const report = await api.get(`/reports/${jobId}`, { token: QA_TOKEN });
    expect(await report.json()).toMatchObject({ jobId, status: 'ready' });
  }).toPass({ timeout: 10_000 });

  // Download the file
  const file = await api.get(`/reports/${jobId}/file`, { token: QA_TOKEN });

  // Check the file: a header and at least one order
  expect(file.status()).toBe(200);
  expect(file.headers()['content-type']).toContain('text/csv');
  const [header, firstOrder] = (await file.text()).split('\n');
  expect(header).toBe(CSV_HEADER);
  expect(firstOrder).toMatch(/^ord-\d+,/);
  logValue('report', jobId);
});

// Negative: the file is not there yet
test('user cannot download a report that is not ready', { tag: '@negative', annotation: tc('TC-API-012') }, async ({ api }) => {
  // Start the report
  const started = await api.get('/reports/export', { token: QA_TOKEN, params: { format: 'csv' } });
  const { jobId } = reportJobSchema.parse(await started.json());

  // Download the file at once
  const file = await api.get(`/reports/${jobId}/file`, { token: QA_TOKEN });

  // Check the error
  expect(file.status()).toBe(409);
  expect(await file.json()).toEqual({ error: 'conflict', message: 'The export is not ready yet' });
  logValue('status', file.status());
});
