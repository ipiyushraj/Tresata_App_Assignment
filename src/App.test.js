import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the app header', () => {
    render(<App />);
    expect(screen.getByText('To-Do App')).toBeInTheDocument();
  });

  test('renders all three status groups', () => {
    render(<App />);
    expect(screen.getByText(/In Progress \(\d+\)/)).toBeInTheDocument();
    expect(screen.getByText(/Pending \(\d+\)/)).toBeInTheDocument();
    expect(screen.getByText(/Completed \(\d+\)/)).toBeInTheDocument();
  });

  test('renders the search bar', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  test('renders the FAB add button', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /add new task/i })).toBeInTheDocument();
  });

  test('clicking FAB navigates to Add Task form', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /add new task/i }));
    expect(screen.getByText('Add Task')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter the title/i)).toBeInTheDocument();
  });

  test('Add Task form shows Cancel and ADD buttons', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /add new task/i }));
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  test('Cancel on Add Task form returns to list view', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /add new task/i }));
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    await screen.findByText('To-Do App', { timeout: 1000 });
  });

  test('submitting Add Task form without a title shows a validation error', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /add new task/i }));
    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
  });
});
