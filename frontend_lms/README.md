## Minimal [(Free version)](https://minimal-kit-react.vercel.app/)

![license](https://img.shields.io/badge/license-MIT-blue.svg)

> Free React Admin Dashboard made with Material-UI components and React.

![preview](public/assets/preview.jpg)

| [Minimal Free](https://minimal-kit-react.vercel.app/) | [Minimal](https://material-ui.com/store/items/minimal-dashboard/) |
| ----------------------------------------------------- | :---------------------------------------------------------------- |
| **6** Demo pages                                      | **50+** demo pages                                                |
| -                                                     | ✓ Multi-language                                                  |
| -                                                     | ✓ Dark/Light Mode 🌓                                              |
| -                                                     | ✓ [More components](https://minimals.cc/components)               |
| -                                                     | ✓ Next.js version                                                 |
| -                                                     | ✓ TypeScript version                                              |
| -                                                     | ✓ Design files (Figma & Sketch)                                   |

## Page demo

- [Dashboard](https://minimal-kit-react.vercel.app/dashboard/app)
- [Users](https://minimal-kit-react.vercel.app/dashboard/user)
- [Product](https://minimal-kit-react.vercel.app/dashboard/products)
- [Blog](https://minimal-kit-react.vercel.app/dashboard/blog)
- [Login](https://minimal-kit-react.vercel.app/login)
- [Not Found](https://minimal-kit-react.vercel.app/404)

## Getting started

- Recommended `node js 16.x` and `npm 6+`. (suggestion v16.15.0)
- Install dependencies: `npm install` / `yarn install`
- Start the project: `npm run start` / `yarn start`

## License

Distributed under the MIT License. See [LICENSE](https://github.com/minimal-ui-kit/minimal.free/blob/main/LICENSE.md) for more information.

## Contact us

Email Us: support@minimals.cc

   <Grid item sm={showSidebar? 12: 8} mx="auto" mb={10}>

            <Box sx={{  flexShrink: 0 }}  >
                <Typography variant='h4' sx={{  flexShrink: 0 }}>
                    Videos, resourse and Notes:
                </Typography>
            </Box>
            <Box component="form"  noValidate id="profileDetails-form" onSubmit={handleSubmit}>
            <Box sx={{ width: '100%' }}>
                {/* <AppBar position="static"> */}
                    <Tabs
                    value={value}
                    
                    onChange={handleTabsChange}
                    indicatorColor="secondary"
                    textColor="inherit"
                    variant="fullWidth"
                    aria-label="full width tabs example"
                    >
                    <Tab label="Course Details" {...a11yProps(0)}/>
                    <Tab label="Modules" {...a11yProps(1)}/>
                    <Tab label="Resources" {...a11yProps(2)}/>
                    <Tab label="Videos" {...a11yProps(3)}/> 
                </Tabs>
                {/* </AppBar> */}
                </Box>
                {/* <SwipeableViews
                    axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                    index={value}
                    onChangeIndex={handleChangeIndex}
                > */}
                    <TabPanel value={value} index={0} dir={theme.direction}>
                        <CourseDetails />
                    </TabPanel>
                    <TabPanel value={value} index={1} dir={theme.direction}>
                        <ModuleDetails/>
                    </TabPanel>
                    <TabPanel value={value} index={2} dir={theme.direction}>
                        <ResourseDetails/>
                    </TabPanel>
                    <TabPanel value={value} index={3} dir={theme.direction}>
                        <VideoDetails/>
                    </TabPanel>
                     
                {/* </SwipeableViews> */}
    
                
            </Box>
          </Grid>