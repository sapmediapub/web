import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { UserRole } from '../../types';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const user = await login(email, password);
      // Ensure the user is an admin before redirecting to the admin dashboard
      if (user.role === UserRole.ADMIN) {
        navigate('/admin/dashboard');
      } else {
        // If a non-admin tries to log in through the admin portal, deny and log them out
        // This is an extra security measure.
        setError('Access Denied: This account does not have administrator privileges.');
        // Consider logging them out if you want to be extra strict: await logout();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to log in.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card title="Administrator Login">
        <form onSubmit={handleLogin} className="space-y-6 p-6">
            <p className="text-sm text-center text-gray-400">This login is for authorized administrators only.</p>
            <Input 
                label="Email"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <Input 
                label="Password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button type="submit" className="w-full" isLoading={isLoading}>
                Login as Admin
            </Button>
        </form>
      </Card>
    </div>
  );
};

export default AdminLogin;