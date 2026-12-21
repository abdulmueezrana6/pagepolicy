import { useEffect } from 'react';

const DisableDevtool = () => {
    useEffect(() => {
        let isMounted = true;

        import('disable-devtool')
            .then((module) => {
                if (!isMounted) return;

                const DisableDevtool = module.default;

                DisableDevtool({
                    disableMenu: true,
                    disableSelect: false,
                    disableCopy: false,
                    disableCut: false,
                    disablePaste: false,
                    clearLog: true,
                    interval: 200,
                    detectors: [0, 1, 2, 3, 4, 5, 6, 7],
                    clearIntervalWhenDevOpenTrigger: true,
                });
            })
            .catch((error) => {
                console.error('Failed to load disable-devtool:', error);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return null;
};

export default DisableDevtool;
