import React from 'react';

interface StatusBadgeProps {
  status: 'pendente' | 'agendado' | 'concluido' | 'cancelado' | string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusStyles = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'agendado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'concluido':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelado':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatStatus = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'pendente': 'Pendente',
      'agendado': 'Agendado',
      'concluido': 'Concluído',
      'cancelado': 'Cancelado'
    };
    return statusMap[status.toLowerCase()] || status;
  };

  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
      ${getStatusStyles(status)}
    `}>
      {formatStatus(status)}
    </span>
  );
};

export default StatusBadge;