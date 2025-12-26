'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  TextField,
  Divider
} from '@mui/material';

interface NameModalProps {
  open: boolean;
  customerName: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
}

const NameModal: React.FC<NameModalProps> = ({
  open,
  customerName,
  onNameChange,
  onSave
}) => {
  return (
    <Dialog open={open} onClose={() => {}} maxWidth="sm" fullWidth>
      <DialogTitle color="secondary">Aloha!</DialogTitle>
      <Divider />
      <DialogContent>
        <div className='pb-4'>
          <Typography variant="body1" sx={{ mb: 2, textAlign: 'justify' }} color="secondary">
            Antes de começar, por favor informe seu nome para que seu pedido chegue corretamente até você.
          </Typography>
        </div>
        <TextField
          label="Nome"
          fullWidth
          value={customerName}
          onChange={(e) => onNameChange(e.target.value)}
          autoFocus
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }} className='mb-4'>
        <Button
          onClick={onSave}
          variant="contained"
          color="primary"
          disabled={!customerName.trim()}
          sx={{ mt: 1 }}
        >
          Continuar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NameModal;