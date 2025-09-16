import { useState, useMemo } from 'react';
import { ArrowLeft, DollarSign, Plus, Trash, ArrowRight, ShoppingBag, Utensils, Bus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

const MOCK_EXCHANGE_RATE = 83.50; // 1 USD to INR

const presetExpenses = [
  { name: 'Food', icon: Utensils },
  { name: 'Transport', icon: Bus },
  { name: 'Shopping', icon: ShoppingBag },
];

export function CurrencyExpenseTracker() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(MOCK_EXCHANGE_RATE);
  const [expenses, setExpenses] = useState([]);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setConvertedAmount(value * MOCK_EXCHANGE_RATE);
  };

  const addExpense = (name, amount) => {
    const expenseValue = parseFloat(amount);
    if (name && !isNaN(expenseValue) && expenseValue > 0) {
      setExpenses([...expenses, { name, amount: expenseValue }]);
      setExpenseName('');
      setExpenseAmount('');
    }
  };

  const removeExpense = (index) => {
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  const totalExpenses = useMemo(() => {
    return expenses.reduce((total, exp) => total + exp.amount, 0);
  }, [expenses]);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-primary p-4 text-white">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/options')}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Currency & Expense Tracker</h1>
            <p className="text-white/90 text-sm">Manage your travel budget</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Currency Converter</CardTitle>
            <CardDescription>1 USD = {MOCK_EXCHANGE_RATE.toFixed(2)} INR</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center space-x-2">
            <Input type="number" value={amount} onChange={handleAmountChange} className="w-1/2" />
            <div className="flex items-center text-muted-foreground">
              <span>USD</span>
              <ArrowRight className="h-4 w-4 mx-2" />
              <span>INR</span>
            </div>
            <div className="w-1/2 font-bold text-lg">
              {convertedAmount.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Tracker</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2 mb-4">
              <Input placeholder="Expense Name" value={expenseName} onChange={(e) => setExpenseName(e.target.value)} />
              <Input type="number" placeholder="Amount (INR)" value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />
              <Button onClick={() => addExpense(expenseName, expenseAmount)}><Plus className="h-4 w-4" /></Button>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-sm text-muted-foreground">Quick Add:</span>
              {presetExpenses.map(preset => (
                <Button key={preset.name} variant="outline" size="sm" onClick={() => addExpense(preset.name, '100')}>
                  <preset.icon className="h-4 w-4 mr-2" /> {preset.name}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              {expenses.map((exp, i) => (
                <div key={i} className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                  <span>{exp.name}</span>
                  <div className="flex items-center">
                    <span>{exp.amount.toFixed(2)} INR</span>
                    <Button variant="ghost" size="icon" onClick={() => removeExpense(i)}><Trash className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </div>
              ))}
            </div>
            {expenses.length > 0 && (
              <div className="flex justify-between items-center mt-4 border-t pt-2">
                <Button variant="destructive" size="sm" onClick={() => setExpenses([])}>Clear All</Button>
                <div className="text-right font-bold text-lg">
                  Total: {totalExpenses.toFixed(2)} INR
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
