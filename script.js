document.addEventListener('DOMContentLoaded', () => {
	const joinForm = document.getElementById('joinForm');
	const roomInput = document.getElementById('roomInput');
	const roomSection = document.getElementById('roomSection');
	const roomTitle = document.getElementById('roomTitle');
	const uploadForm = document.getElementById('uploadForm');
	const codeUpload = document.getElementById('codeUpload');
	const codePreview = document.getElementById('codePreview');

	function generateRandomRoom() {
		const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
		let room = '';
		for (let i = 0; i < 6; i++) {
			room += chars.charAt(Math.floor(Math.random() * chars.length));
		}
		return 'Room-' + room;
	}

	joinForm.addEventListener('submit', (e) => {
		e.preventDefault();
		let roomName = roomInput.value.trim();
		if (!roomName) {
			roomName = generateRandomRoom();
		}
		roomTitle.textContent = `You joined: ${roomName}`;
		roomSection.style.display = 'block';
		joinForm.style.display = 'none';
	});

	uploadForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const file = codeUpload.files[0];
		if (!file) {
			codePreview.textContent = 'No file selected.';
			return;
		}
		const reader = new FileReader();
		reader.onload = function(evt) {
			codePreview.textContent = evt.target.result;
		};
		reader.readAsText(file);
	});
});
