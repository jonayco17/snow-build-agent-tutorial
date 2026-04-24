import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '0ae4747b04614b258515ad58441265af'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '4463cf81398141728484886238a32746'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'b466e7da196143ea89ef7b97ae282dfe'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'c33157c48aa84a29a86ef99da0df2bdd'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'ef90c7090e544689a8821eb66ff8a214'
                    }
                }
            }
        }
    }
}
