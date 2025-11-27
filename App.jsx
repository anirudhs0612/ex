import AccountList from "./components/AccountList";
import AddTransaction from "./components/AddTransaction";
import TransactionHistory from "./components/TransactionHistory";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Dashboard />
      <hr />
      <AccountList />
      <hr />
      <AddTransaction />
      <hr />
      <TransactionHistory />
    </div>
  );
}
