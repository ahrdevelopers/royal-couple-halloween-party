(function(){
    window.ClonerLog= window.ClonerLog || console.log;


    window.showNextAd= function() {
        ClonerLog("window.showNextAd", arguments);
    }


    window.preroll= {

        config: {
            loaderObjectName: "preroll",
            onFail: null,
            onReady: null,
            onSuccess: null,
        },

        registerRewardCallbacks: function(OPTIONs) {
            ClonerLog("window.preroll.registerRewardCallbacks", arguments);
            this.config.onFail= OPTIONs?.["onFail"];
            this.config.onReady= OPTIONs?.["onReady"];
            this.config.onSuccess= OPTIONs?.["onSuccess"];
        },

        refetchAd: function(myResumeGameFunction) {
            ClonerLog("window.preroll.refetchAd", arguments);
            myResumeGameFunction && myResumeGameFunction();
            return new Promise((resolve)=> {
                resolve(true);
            });
        },

        showRewardAd: function() {
            ClonerLog("window.preroll.showRewardAd", arguments);
            this.config.onSuccess && this.config.onSuccess();
            return new Promise((resolve)=> {
                resolve(true);
            });
        },
    }
})();
