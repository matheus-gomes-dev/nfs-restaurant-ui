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

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  cart: Product[];
  total: number;
  observation: string;
  onObservationChange: (value: string) => void;
}

const OrderModal: React.FC<OrderModalProps> = ({
  open,
  onClose,
  onConfirm,
  cart,
  total,
  observation,
  onObservationChange
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle color="secondary">Resumo do Pedido</DialogTitle>
      <Divider />
      <DialogContent>
        {cart.map((product, index) => (
          <Typography key={index} variant="body2" color="secondary">
            • {product.name}: R$ {product.price.toFixed(2)}
          </Typography>
        ))}
        <Typography variant="h6" sx={{ mt: 2 }} color="secondary">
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
        >
          Confirmar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderModal;