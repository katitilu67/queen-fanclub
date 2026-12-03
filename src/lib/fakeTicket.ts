const FILE_NAME = 'entrada_real_no_fake.txt';

const FILE_CONTENT = `==========================================
          ENTRADA REAL (NO FAKE)
==========================================

            _.-""""-._
          .'  .-==-.  '.
         /   /  o  o \\   \\
        |   |    ^    |   |
         \\   \\  \\__/  /   /
          '.  '-.__.-'  .'
            '-._____.-'

   .--------------------------------.
   |                                |
   |     E E E E E E O !!!          |
   |                                |
   '--------------------------------'

Esta entrada no es real. Tu paciencia tampoco fue encontrada.
==========================================
`;

export function downloadFakeTicket() {
  const blob = new Blob([FILE_CONTENT], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = FILE_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
