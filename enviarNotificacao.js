// utils/enviarNotificacao.js
const Pusher = require('pusher');

const pusher = new Pusher({
  appId: '1890632',
  key: 'dd78661dc83711748d87',
  secret: 'a73048f56a0c5a4fb02c',
  cluster: 'us2',
  useTLS: true,
});

const sendNotification = (title, message) => {
  pusher.trigger('my-channel', 'my-event', {
    title,
    message,
  });
};

module.exports = { sendNotification };
