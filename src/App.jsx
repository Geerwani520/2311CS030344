import { useNotifications } from "./hooks/useNotifications";

export default function App() {
  const { notifications, loading, error } = useNotifications();

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading notifications</h2>;

  return (
    <div>
      <h1>Notifications App</h1>

      {notifications.map((item, index) => (
        <div key={index}>
          <pre>{JSON.stringify(item, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}