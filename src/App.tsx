/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ExpenseModal } from './components/ExpenseModal';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { useSmartBudgetStore } from './hooks/useSmartBudgetStore';
import { BudgetPlannerPage } from './pages/BudgetPlannerPage';
import { DashboardPage } from './pages/DashboardPage';
import { LiteracyPage } from './pages/LiteracyPage';
import { LoginPage } from './pages/LoginPage';
import { PlanningPage } from './pages/PlanningPage';
import { ProfilePage } from './pages/ProfilePage';
import { SavingsPlannerPage } from './pages/SavingsPlannerPage';
import { SchemesPage } from './pages/SchemesPage';
import { Expense, NavSection } from './types/budget';

export default function App() {
  const {
    state,
    selectedMonth,
    setSelectedMonth,
    availableMonths,
    currentMonthIncome,
    currentMonthExpenses,
    totalMonthExpenses,
    remainingBalance,
    totalSavings,
    categoryBreakdown,
    budgetUsagePercent,
    alertStatus,
    monthlyHistorySummaries,
    setLanguage,
    updateProfile,
    setMonthlyIncome,
    addExpense,
    updateExpense,
    deleteExpense,
    addSavingsGoal,
    updateSavingsGoal,
    depositToSavingsGoal,
    deleteSavingsGoal,
    loginWithDetails,
    loginAsDemo,
    logout,
    resetToDemoData,
  } = useSmartBudgetStore();

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleOpenAddExpense = () => {
    setEditingExpense(null);
    setExpenseModalOpen(true);
  };

  const handleOpenEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setExpenseModalOpen(true);
  };

  const handleSaveExpense = (data: Omit<Expense, 'id'>) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, data);
    } else {
      addExpense(data);
    }
  };

  if (!state.isAuthenticated) {
    return (
      <LoginPage
        language={state.language}
        onChangeLanguage={setLanguage}
        savedProfile={state.profile}
        onLoginWithDetails={(details) => {
          loginWithDetails(details);
          setActiveSection('dashboard');
        }}
        onLoginAsDemo={() => {
          loginAsDemo();
          setActiveSection('dashboard');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#17231C]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        language={state.language}
        profile={state.profile}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={logout}
      />

      <div className="lg:pl-64 flex min-h-screen flex-col">
        <TopBar
          activeSection={activeSection}
          language={state.language}
          onChangeLanguage={setLanguage}
          selectedMonth={selectedMonth}
          availableMonths={availableMonths}
          onChangeMonth={setSelectedMonth}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickAddExpense={handleOpenAddExpense}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {activeSection === 'dashboard' && (
              <DashboardPage
                language={state.language}
                selectedMonth={selectedMonth}
                availableMonths={availableMonths}
                onSelectMonth={setSelectedMonth}
                income={currentMonthIncome}
                totalExpenses={totalMonthExpenses}
                remainingBalance={remainingBalance}
                totalSavings={totalSavings}
                budgetLimit={state.profile.monthlyBudgetLimit}
                budgetUsagePercent={budgetUsagePercent}
                alertStatus={alertStatus}
                categoryBreakdown={categoryBreakdown}
                monthlyHistory={monthlyHistorySummaries}
                recentExpenses={currentMonthExpenses}
                savingsGoals={state.savingsGoals}
                onNavigate={setActiveSection}
                onOpenAddExpense={handleOpenAddExpense}
                onUpdateMonthlyIncome={setMonthlyIncome}
              />
            )}

            {activeSection === 'budget' && (
              <BudgetPlannerPage
                language={state.language}
                selectedMonth={selectedMonth}
                availableMonths={availableMonths}
                onSelectMonth={setSelectedMonth}
                income={currentMonthIncome}
                budgetLimit={state.profile.monthlyBudgetLimit}
                totalExpenses={totalMonthExpenses}
                remainingBalance={remainingBalance}
                budgetUsagePercent={budgetUsagePercent}
                alertStatus={alertStatus}
                expenses={currentMonthExpenses}
                monthlyHistory={monthlyHistorySummaries}
                onUpdateMonthlyIncome={setMonthlyIncome}
                onUpdateBudgetLimit={(limit) =>
                  updateProfile({ monthlyBudgetLimit: Math.max(0, Math.round(limit)) })
                }
                onAddExpenseClick={handleOpenAddExpense}
                onEditExpenseClick={handleOpenEditExpense}
                onDeleteExpense={deleteExpense}
                onNavigate={setActiveSection}
              />
            )}

            {activeSection === 'savings' && (
              <SavingsPlannerPage
                language={state.language}
                goals={state.savingsGoals}
                onAddGoal={addSavingsGoal}
                onUpdateGoal={updateSavingsGoal}
                onDeposit={depositToSavingsGoal}
                onDeleteGoal={deleteSavingsGoal}
              />
            )}

            {activeSection === 'schemes' && <SchemesPage language={state.language} />}

            {activeSection === 'literacy' && <LiteracyPage language={state.language} />}

            {activeSection === 'planning' && (
              <PlanningPage
                language={state.language}
                selectedMonth={selectedMonth}
                availableMonths={availableMonths}
                onSelectMonth={setSelectedMonth}
                income={currentMonthIncome}
                totalExpenses={totalMonthExpenses}
                remainingBalance={remainingBalance}
                budgetLimit={state.profile.monthlyBudgetLimit}
                categoryBreakdown={categoryBreakdown}
                savingsGoals={state.savingsGoals}
              />
            )}

            {activeSection === 'profile' && (
              <ProfilePage
                language={state.language}
                onChangeLanguage={setLanguage}
                profile={state.profile}
                expenses={state.expenses}
                onUpdateProfile={updateProfile}
                onResetToDemo={resetToDemoData}
                onLogout={logout}
              />
            )}
          </div>
        </main>
      </div>

      <ExpenseModal
        isOpen={expenseModalOpen}
        onClose={() => setExpenseModalOpen(false)}
        onSave={handleSaveExpense}
        initialExpense={editingExpense}
        defaultMonth={selectedMonth}
        language={state.language}
      />
    </div>
  );
}
