'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Divider
} from '@mui/material';

interface NameModalProps {
  open: boolean;
  customerName: string;
  onClose: () => void;
}

const OrderReceivedModal: React.FC<NameModalProps> = ({
  open,
  customerName,
  onClose
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle color="secondary">Pedido Recebido</DialogTitle>
      <Divider />
      <DialogContent>
        <div className='pb-4'>
          <Typography variant="body1" sx={{ mb: 2, textAlign: 'justify' }} color="secondary">
            Obrigado {customerName}, seu pedido foi recebido! Agora é só ficar à vontade e aguardar enquanto preparamos tudo com muito carinho.
            Se precisar de algo mais, é só chamar! 
          </Typography>
        </div>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }} className='mb-4'>
        <Button
          onClick={onClose}
          variant="contained"
          color="primary"
        >
          Ok
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderReceivedModal;