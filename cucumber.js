module.exports = {
  default: {
    timeout: 70000,
    require: ['src/step-definitions/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress', 'html:test-results/cucumber-report.html'],
    paths: ['features/**/*.feature']
  }
};