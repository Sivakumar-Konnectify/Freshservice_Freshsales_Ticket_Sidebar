init();
async function init() {
    try {
        let client = await app.initialized();
        window.__custom_client = client;
        let iparams = await client.iparams.get()
        window.__custom_iparam = iparams;
        console.log("calling contactPageAppInit")
        await sidebarAppInit(client, iparams);
    } catch (error) {
        console.error("Error initializing app", error);
    }
}