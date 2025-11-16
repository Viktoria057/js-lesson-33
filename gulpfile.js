const { src, dest, watch, task, series, parallel } = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const browserSync = require('browser-sync').create()
const cssnano = require('cssnano')
const rename = require('gulp-rename')
const postcss = require('gulp-postcss')
const autoprefixer = require('autoprefixer')
const csscomb = require('gulp-csscomb')

const PATH = {
    scssFolder: './assets/scss',
    scssRootFile: './assets/scss/style.scss',
    scssAllFiles: './assets/scss/**/*.scss',
    cssFolder: './assets/css',
    htmlAllFiles: './src/**/*.html',
    jsAllFiles: './assets/js/**/*.js'
}

const PLUGIN = [
    autoprefixer({
        overrideBrowserslist: ['last 5 versions'],
        cascade: false
    })
]

function scssBase() {
    return src(PATH.scssRootFile)
        .pipe(sass().on('error', sass.logError))
        .pipe(postcss(PLUGIN))
        .pipe(dest(PATH.cssFolder))
        .pipe(browserSync.stream())
}

function scssMin() {
    const pluginsForMiniFile = [...PLUGIN, cssnano()]
    return src(PATH.scssRootFile)
        .pipe(sass().on('error', sass.logError))
        .pipe(postcss(pluginsForMiniFile))
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest(PATH.cssFolder))
        .pipe(browserSync.stream())
}

// ✔ ТАСК ДЛЯ СТАЙЛІНГУ SCSS
function comb() {
    return src(PATH.scssAllFiles)
        .pipe(csscomb())
        .pipe(dest(PATH.scssFolder))
}

function syncInit() {
    browserSync.init({
        server: { baseDir: './' }
    })
}

function watchFiles() {
    syncInit()
    watch(PATH.scssAllFiles, series(comb, scssBase, scssMin))
    watch(PATH.htmlAllFiles).on('change', browserSync.reload)
    watch(PATH.jsAllFiles).on('change', browserSync.reload)
}

task('scss', series(comb, scssBase, scssMin))
task('watch', watchFiles)
task('scssMin', scssMin)
task('comb', comb)
