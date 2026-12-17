import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';

const CATS = [
  { id: 'food', label: '🍛 Food', color: '#EC4899' },
  { id: 'transport', label: '🚌 Transport', color: '#06B6D4' },
  { id: 'accommodation', label: '🏨 Stay', color: '#84CC16' },
  { id: 'permits', label: '📋 Permits', color: '#F59E0B' },
  { id: 'activities', label: '🎯 Activities', color: '#8B5CF6' },
  { id: 'other', label: '📦 Other', color: '#6B7280' },
];

export default function BudgetScreen() {
  const [expenses, setExpenses] = useState([
    { id: '1', cat: 'food', amount: 1500, desc: 'Lunch at teahouse', date: '2026-06-08' },
    { id: '2', cat: 'transport', amount: 2500, desc: 'Bus to Pokhara', date: '2026-06-07' },
    { id: '3', cat: 'accommodation', amount: 1200, desc: 'Guesthouse', date: '2026-06-07' },
    { id: '4', cat: 'permits', amount: 3000, desc: 'ACAP Permit', date: '2026-06-06' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newCat, setNewCat] = useState('food');
  const [newAmt, setNewAmt] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [totalBudget, setTotalBudget] = useState('100000');

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const budget = parseInt(totalBudget) || 100000;
  const remaining = budget - total;

  const catTotals = CATS.map(c => ({ ...c, total: expenses.filter(e => e.cat === c.id).reduce((s, e) => s + e.amount, 0) })).filter(c => c.total > 0).sort((a, b) => b.total - a.total);
  const maxCat = Math.max(...catTotals.map(c => c.total), 1);

  const addExpense = () => {
    if (!newAmt || !newDesc) return;
    setExpenses(prev => [{ id: Date.now().toString(), cat: newCat, amount: parseInt(newAmt), desc: newDesc, date: new Date().toISOString().split('T')[0] }, ...prev]);
    setNewAmt(''); setNewDesc(''); setShowForm(false);
  };

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>💰 Budget Tracker</Text>

      <View style={s.overview}>
        <View style={s.row}><View style={s.half}><Text style={s.label}>Total Budget</Text><TextInput style={s.budgetInput} value={totalBudget} onChangeText={setTotalBudget} keyboardType="numeric" /></View></View>
        <View style={s.progressBar}><View style={[s.progressFill, { width: `${Math.min((total / budget) * 100, 100)}%` }]} /></View>
        <View style={s.statsRow}>
          <View style={s.stat}><Text style={[s.statVal, { color: '#EF4444' }]}>Rs {total.toLocaleString()}</Text><Text style={s.statLbl}>Spent</Text></View>
          <View style={s.stat}><Text style={[s.statVal, { color: remaining >= 0 ? '#059669' : '#EF4444' }]}>Rs {remaining.toLocaleString()}</Text><Text style={s.statLbl}>{remaining >= 0 ? 'Remaining' : 'Over budget!'}</Text></View>
          <View style={s.stat}><Text style={s.statVal}>{expenses.length}</Text><Text style={s.statLbl}>Transactions</Text></View>
        </View>
      </View>

      {catTotals.length > 0 && <Text style={s.sectionTitle}>Spending by Category</Text>}
      {catTotals.map(c => (
        <View key={c.id} style={s.catRow}>
          <Text style={s.catLabel}>{c.label}</Text>
          <View style={s.catBarBg}><View style={[s.catBar, { width: `${(c.total / maxCat) * 100}%`, backgroundColor: c.color }]} /></View>
          <Text style={s.catAmt}>Rs {c.total.toLocaleString()}</Text>
        </View>
      ))}

      <TouchableOpacity style={s.addBtn} onPress={() => setShowForm(!showForm)}>
        <Text style={s.addBtnText}>{showForm ? 'Cancel' : '+ Add Expense'}</Text>
      </TouchableOpacity>

      {showForm && (
        <View style={s.form}>
          <Text style={s.label}>Category</Text>
          <View style={s.catPicker}>{CATS.map(c => (
            <TouchableOpacity key={c.id} style={[s.catChip, newCat === c.id && { backgroundColor: c.color }]} onPress={() => setNewCat(c.id)}>
              <Text style={[s.catChipText, newCat === c.id && { color: '#fff' }]}>{c.label}</Text>
            </TouchableOpacity>
          ))}</View>
          <TextInput style={s.formInput} value={newAmt} onChangeText={setNewAmt} placeholder="Amount (NPR)" keyboardType="numeric" />
          <TextInput style={s.formInput} value={newDesc} onChangeText={setNewDesc} placeholder="Description" />
          <TouchableOpacity style={s.saveBtn} onPress={addExpense}><Text style={s.saveBtnText}>Save</Text></TouchableOpacity>
        </View>
      )}

      <Text style={s.sectionTitle}>Recent Expenses</Text>
      {expenses.map(e => {
        const cat = CATS.find(c => c.id === e.cat);
        return (
          <View key={e.id} style={s.expCard}>
            <Text style={s.expEmoji}>{cat?.label.split(' ')[0]}</Text>
            <View style={{ flex: 1 }}><Text style={s.expDesc}>{e.desc}</Text><Text style={s.expDate}>{e.date}</Text></View>
            <Text style={s.expAmt}>Rs {e.amount.toLocaleString()}</Text>
          </View>
        );
      })}

      <View style={s.tipCard}>
        <Text style={s.tipTitle}>💡 Budget Tips</Text>
        <Text style={s.tip}>• Dal Bhat = best value (unlimited refills!)</Text>
        <Text style={s.tip}>• Teahouses cheaper than hotels</Text>
        <Text style={s.tip}>• Local buses beat tourist buses</Text>
        <Text style={s.tip}>• Bargain at shops (start at 50%)</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111', padding: 16, paddingBottom: 4 },
  overview: { margin: 16, padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  label: { fontSize: 13, fontWeight: '500', color: '#374151', marginBottom: 4 },
  budgetInput: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 10, fontSize: 16, fontWeight: '600' },
  progressBar: { height: 8, backgroundColor: '#E5E7EB', borderRadius: 4, marginTop: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2563EB', borderRadius: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 },
  stat: { alignItems: 'center' },
  statVal: { fontSize: 17, fontWeight: 'bold', color: '#111' },
  statLbl: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#111', paddingHorizontal: 16, marginTop: 12, marginBottom: 6 },
  catRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 6 },
  catLabel: { width: 100, fontSize: 13, color: '#374151' },
  catBarBg: { flex: 1, height: 18, backgroundColor: '#F3F4F6', borderRadius: 4, overflow: 'hidden', marginHorizontal: 8 },
  catBar: { height: '100%', borderRadius: 4 },
  catAmt: { width: 75, textAlign: 'right', fontSize: 13, fontWeight: '500' },
  addBtn: { margin: 16, backgroundColor: '#2563EB', borderRadius: 10, padding: 14, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  form: { margin: 16, padding: 14, backgroundColor: '#F9FAFB', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  catPicker: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  catChip: { backgroundColor: '#E5E7EB', borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  catChipText: { fontSize: 12, color: '#374151' },
  formInput: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 10, fontSize: 15, marginBottom: 8 },
  saveBtn: { backgroundColor: '#059669', borderRadius: 8, padding: 12, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  expCard: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 6, padding: 12, backgroundColor: '#F9FAFB', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  expEmoji: { fontSize: 22, marginRight: 10 },
  expDesc: { fontSize: 14, fontWeight: '500', color: '#111' },
  expDate: { fontSize: 12, color: '#9CA3AF' },
  expAmt: { fontSize: 15, fontWeight: '600', color: '#111' },
  tipCard: { margin: 16, padding: 14, backgroundColor: '#FFFBEB', borderRadius: 10, borderWidth: 1, borderColor: '#FDE68A' },
  tipTitle: { fontSize: 15, fontWeight: '600', color: '#92400E', marginBottom: 6 },
  tip: { fontSize: 13, color: '#78350F', marginBottom: 4 },
});
