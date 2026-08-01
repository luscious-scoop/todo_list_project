export function setLocalStorageItem(name, param) {
	localStorage.setItem(name, JSON.stringify(param));
}

export function getLocalStorageItem(name) {
	return JSON.parse(localStorage.getItem(name));
}

export function projectsRawDataController() {
	let notesData = getLocalStorageItem('notesData') || [];
	let projectsRawData = getLocalStorageItem('projectsRawData') || {};

	let homeRawData = getLocalStorageItem('homeData') || [];

	const updateData = () => {
		setLocalStorageItem('projectsRawData', projectsRawData);
		setLocalStorageItem('notesData', notesData);
		setLocalStorageItem('homeData', homeRawData);
	};

	const updateRawData = (notesArray, defaultArray, projectsObjects) => {
		notesData = [];
		notesData = [...notesArray];

		let dfArray = defaultArray;
		homeRawData = [];

		homeRawData = [...dfArray];
		updateData();

		let projects = projectsObjects;
		if (Object.keys(projects).length === 0) {
			projectsRawData = {};
			updateData();
			return;
		}

		for (let project in projects) {
			projectsRawData = {};
			projectsRawData[project] = [];
		}
		updateData();

		for (let project in projects) {
			let array = projects[project].getToDoArray();

			if (array.length !== 0 && array) {
				projectsRawData[project] = [...array];
			}
		}

		updateData();
	};
	const getRawDataArray = (key = false) => {
		if (key === 'notes') {
			return notesData;
		}
		if (key === 'home') {
			return homeRawData;
		}

		return projectsRawData[key];
	};

	const getProjects = () => projectsRawData;

	return {
		updateRawData,
		getRawDataArray,
		getProjects,
	};
}
