import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Modal from '../../components/layouts/Modal';
import AddExpenseForm from '../../components/Expense/AddExpenseForm';
import toast from 'react-hot-toast';
import IncomeList from '../../components/Income/IncomeList';
import DeleteAlert from '../../components/layouts/DeleteAlert';
import {useUserAuth} from '../../hooks/useUserAuth';
import ExpenseList from '../../components/Expense/ExpenseList';

const Expense = () => {
  useUserAuth();
  
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);

  // Get All Expense Details
  const fetchExpenseDetails = async() => {
    if(loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);

      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.error('Щось пішло не так. Спробуйте ще раз.', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Add Expense
  const handleAddExpense = async(expense) => {
    const {category, amount, date, icon} = expense;

    // Validation Checks
    if(!category.trim()) {
      toast.error('Категорія обовʼязкова.');
      return;
    }

    if(!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Сума повинна бути числом більше 0.');
      return;
    }

    if(!date) {
      toast.error('Дата обовʼязкова.');
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon,
      });

      setOpenAddExpenseModal(false);
      toast.success('Витрату успішно додано');
      fetchExpenseDetails();
    } catch (error) {
      console.error('Помилка при додаванні витрати:', error.response?.data?.message || error.message);
    }
  };

  // Delete Expense
  const deleteExpense = async(id) => {
    try {
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

      setOpenDeleteAlert({show: false, data: null});
      toast.success('Витрату успішно видалено');
      fetchExpenseDetails();
    } catch (error) {
      console.error('Помилка при видаленні витрати:', error.response?.data?.message || error.message);
    }
  };

  // Handle download expense details
  const handleDownloadExpenseDetails = async() => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE, {
          responseType: 'blob',
        }
      );

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'expense_details.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Помилка при завантаженні даних:', error);
      toast.error('Не вдалося завантажити файл. Спробуйте ще раз.');
    }
  };

  useEffect(() => {
    fetchExpenseDetails();

    return () => {};
  }, []);
    

  return (
    <DashboardLayout activeMenu="Витрати">
      <div className="sections">
        <div className="section-content block">
         
            <ExpenseOverview 
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModal(true)}
            />
          

          <ExpenseList
            transactions={expenseData}
            onDelete={(id) => {
              setOpenDeleteAlert({show: true, data: id});
            }}
            onDownload={handleDownloadExpenseDetails}
          />
        </div>

        <Modal
          isOpen={openAddExpenseModal}
          onClose={() => setOpenAddExpenseModal(false)}
          title="Додати витрату"
        >
          <AddExpenseForm onAddExpense={handleAddExpense}/>
        </Modal>

        <Modal 
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({show: false, data: null})}
          title="Видалити витрату"
        >
          <DeleteAlert 
            content="Ви впевнені, що хочете видалити цю витрату?" 
            onDelete={() => deleteExpense(openDeleteAlert.data)} 
          />
        </Modal>
      </div>
    </DashboardLayout>
  )
};

export default Expense;