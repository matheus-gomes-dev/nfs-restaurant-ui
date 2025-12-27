'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Divider,
  TextField
} from '@mui/material';
import { Product } from '@/types/products';

interface OrderModalProps {
  open: boolean;
  loading: boolean;
  cart: Product[];
  total: number;
  observation: string;
  onObservationChange: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({
  open,
  loading,
  cart,
  total,
  observation,
  onObservationChange,
  onClose,
  onConfirm,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle color="secondary">Resumo do Pedido</DialogTitle>
      <Divider />
      <DialogContent>
        {cart.map((product, index) => (
          <Typography key={`${product.id}-${index}`} variant="body2" color="secondary">
            • {product.name}: R$ {product.price.toFixed(2)}
          </Typography>
        ))}
        <Typography variant="h6" sx={{ mt: 2 }} color="primary">
          Total: R$ {total.toFixed(2)}
        </Typography>
        <TextField
          label="Observações (opcional)"
          multiline
          rows={3}
          fullWidth
          value={observation}
          onChange={(e) => onObservationChange(e.target.value)}
          sx={{ mt: 2 }}
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }} className='mb-4'>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{ mt: 1, backgroundColor: '#FFFFFF', color: '#000000' }}
        >
          Cancelar
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="primary"
          sx={{ mt: 1 }}
          loading={loading}
        >
          Confirmar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderModal;