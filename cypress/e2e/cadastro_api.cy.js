describe('API - Cadastro', () => {


    it('Deve iniciar cadastro pela API', () => {


        const email = `qa${Date.now()}@gmail.com`


        cy.request({

            method: 'POST',

            url: 'https://api.dairyapp.ai/auth/register',

            body: {

                name: 'Teste QA',

                email: email,

                password: 'Senha@123',

                acceptedTerms: true

            },

            failOnStatusCode: false


        }).then((response) => {


            expect(response.status)
                .to.eq(400)


            expect(response.body.error.code)
                .to.eq('EMAIL_VERIFICATION_REQUIRED')


        })


    })

    describe('API - Planos', () => {


        let token


        beforeEach(() => {


            cy.request({

                method: 'POST',

                url: 'https://api.dairyapp.ai/auth/login',

                body: {

                    email: 'ellen@commandix.tech',

                    password: 'Senha@123'

                }


            }).then((response) => {


                token = response.body.token


            })


        })



        it('Ver retorno do login API', () => {

            cy.request({

                method: 'POST',
                url: 'https://api.dairyapp.ai/auth/login',

                body: {
                    email: 'ellen@commandix.tech',
                    password: 'Senha@123'
                }

            }).then((response) => {

                cy.log(JSON.stringify(response.body))

                console.log(response.body)

            })



        })


    })
})