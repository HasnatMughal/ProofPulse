const {createProject, getUserProjects, getProjectBySlug, getProjectById, deleteProject} = require('../Controllers/ProjectController')
const express = require('express')
const requireAuth = require('../middlewares/requireAuth')
const verifyToken = require('../middlewares/verifyToken')

const ProjectRouter = express.Router()


ProjectRouter.post('/createProject', verifyToken, createProject )

ProjectRouter.get('/getUserProjects', verifyToken, getUserProjects)

ProjectRouter.get('/:slug', getProjectBySlug)

ProjectRouter.delete('/deleteProject/:projectId',verifyToken, deleteProject)

ProjectRouter.get('/getProjectById/:id', verifyToken, getProjectById)


module.exports = ProjectRouter