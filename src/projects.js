import { taskController, task } from './task.js';
import { screenController } from './ui.js';

export function projectController() {
	let defaultProject = taskController();

	const getDefaultProject = () => defaultProject;
	const projects = {};

	const getAllProjects = () => projects;

	const checkProjectDuplicates = (data) => {
		let isDuplicate = false;

		let projects = getAllProjects();

		for (let key in projects) {
			if (key === data) {
				isDuplicate = true;
			}
		}

		return isDuplicate;
	};

	const addProject = (name) => {
		if (checkProjectDuplicates(name)) {
			alert('This Project Exists');
			return;
		}
		projects[name] = taskController();
	};

	const getProject = (name) => {
		let project;
		for (const key in projects) {
			if (key === name) {
				project = projects[key];

				return project;
			}
		}
	};

	const deleteProject = (name) => {
		delete projects[name];
	};
	return {
		getDefaultProject,
		deleteProject,
		addProject,
		getAllProjects,
		getProject,
	};
}
