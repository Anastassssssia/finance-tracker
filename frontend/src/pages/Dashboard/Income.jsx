import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import IncomeOverview from '../../components/Income/IncomeOverview';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Modal from '../../components/layouts/Modal';
import AddIncomeForm from '../../components/Income/AddIncomeForm';
import toast from 'react-hot-toast';
import IncomeList from '../../components/Income/IncomeList';
import DeleteAlert from '../../components/layouts/DeleteAlert';
import {useUserAuth} from '../../hooks/useUserAuth';

const Income = () => {
  useUserAuth();
  
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);

  // Get All Income Details
  const fetchIncomeDetails = async() => {
    if(loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`);

      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.error('Сталася помилка. Спробуйте ще раз.', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Add Income
  const handleAddIncome = async(income) => {
    const {source, amount, date, icon} = income;

    // Validation Checks
    if(!source.trim()) {
      toast.error('Поле "Джерело" є обовʼязковим.');
      return;
    }

    if(!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Сума повинна бути числом більше 0.');
      return;
    }

    if(!date) {
      toast.error('Поле "Дата" є обовʼязковим.');
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
        source,
        amount,
        date,
        icon,
      });

      setOpenAddIncomeModal(false);
      toast.success('Дохід успішно додано');
      fetchIncomeDetails();
    } catch (error) {
      console.error('Помилка при додаванні доходу:', error.response?.data?.message || error.message);
    }
  };

  // Delete Income
  const deleteIncome = async(id) => {
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));

      setOpenDeleteAlert({show: false, data: null});
      toast.success('Інформацію про дохід видалено успішно');
      fetchIncomeDetails();
    } catch (error) {
      console.error('Помилка при видаленні доходу:', error.response?.data?.message || error.message);
    }
  };

  // Handle download income details
  const handleDownloadIncomeDetails = async() => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.INCOME.DOWNLOAD_INCOME, {
          responseType: 'blob',
        }
      );

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'income_details.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Помилка при завантаженні доходів:', error);
      toast.error('Не вдалося завантажити доходи. Спробуйте ще раз');
    }
  };

  useEffect(() => {
    fetchIncomeDetails();

    return () => {};
  }, []);
  
  return (
    <DashboardLayout activeMenu="Доходи">
      <div className="sections">
        <div className="section-content block">
          <IncomeOverview 
            transactions={incomeData} 
            onAddIncome={() => setOpenAddIncomeModal(true)}
          />

          <IncomeList
            transactions={incomeData}
            onDelete={(id) => {
              setOpenDeleteAlert({show: true, data: id});
            }}
            onDownload={handleDownloadIncomeDetails}
          />
        </div>
      </div>

      <Modal 
        isOpen={openAddIncomeModal}
        onClose={() => setOpenAddIncomeModal(false)}
        title="Додати дохід"
      >
        <AddIncomeForm onAddIncome={handleAddIncome} />
      </Modal>

      <Modal 
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({show: false, data: null})}
        title="Видалити дохід"
      >
        <DeleteAlert 
          content="Ви впевнені, що хочете видалити цю інформацію про дохід?" 
          onDelete={() => deleteIncome(openDeleteAlert.data)} 
        />
      </Modal>

    </DashboardLayout>
  )
};

export default Income;