import neostandard from 'neostandard'

export default [
	...neostandard({ env: ['browser'], noStyle: true }),
	{
		rules: {
			curly: 'off',
		},
	},
]
