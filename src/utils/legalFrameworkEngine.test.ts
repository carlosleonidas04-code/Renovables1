import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNetBilling,
  classifyEnergyProject,
  targetForYear,
} from './legalFrameworkEngine';
import { LEGAL_QUIZ, LEGAL_SYLLABUS } from '../data/legalFrameworkBookData';

test('Ley 27.191 target in force for 2026 is the 20% step of 2025', () => {
  assert.equal(targetForYear(2016), null);
  assert.equal(targetForYear(2017)?.minimumSharePct, 8);
  assert.equal(targetForYear(2024)?.minimumSharePct, 18);
  assert.equal(targetForYear(2026)?.minimumSharePct, 20);
});

test('a 45 MW park is not a Ley 27.424 user-generator', () => {
  const wholesale = classifyEnergyProject('wholesale');
  assert.match(wholesale.statute, /27\.191/);
  assert.match(wholesale.sanJuanNote, /Caucete/);
  const user = classifyEnergyProject('user-generator');
  assert.match(user.statute, /27\.424/);
  assert.match(user.why, /precio de inyección/);
});

test('net billing credits exported kWh at the injection price, not one-for-one', () => {
  const bill = calculateNetBilling({
    selfConsumedKwh: 250,
    exportedKwh: 182,
    importedKwh: 140,
    retailArsPerKwh: 80,
    injectionArsPerKwh: 40,
    fixedChargeArs: 2500,
  });
  assert.equal(bill.generationKwh, 432);
  assert.equal(bill.consumptionKwh, 390);
  assert.equal(bill.energyChargeArs, 11200);
  assert.equal(bill.injectionCreditArs, 7280);
  assert.equal(bill.totalArs, 6420);
  assert.notEqual(bill.energyChargeArs - bill.injectionCreditArs, (140 - 182) * 80);
});

test('legal syllabus and quiz exist', () => {
  assert.ok(LEGAL_SYLLABUS.length >= 4);
  assert.ok(LEGAL_QUIZ.length >= 6);
});
