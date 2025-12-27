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

const WelcomeModal: React.FC<NameModalProps> = ({
  open,
  customerName,
  onClose
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle color="secondary">Aloha!</DialogTitle>
      <Divider />
      <DialogContent>
        <div className='pb-4'>
          <Typography variant="body1" sx={{ mb: 2, textAlign: 'justify' }} color="secondary">
            Seja bem vindo à Natal Free Surf, {customerName}! Aproveite nosso cardápio e não deixe faltar a energia do surf!
            Para fazer seu pedido é simples: adicione os items que desejar e, quando finalizar, basta clicar no botão ao topo para pedir.
            Bom apetite e boas ondas! 🤙🌊
          </Typography>
        </div>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }} className='mb-4'>
        <Button
          onClick={onClose}
          variant="contained"
          color="primary"
          sx={{ mt: 1 }}
        >
          Continuar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WelcomeModal;