












#**********************************************************************      
# IMPORT CSV DATA FILE
#**********************************************************************    

    def import_csv_data(self, user=None, file_obj=None, tab_status=None):
        # print("sdcdcd")
        self.user = user.id
        self.file_obj = file_obj

        self.uploaded = False
        self.path = None
        self.account_dataframe = None
        self.template_id = None
        self.file_identifier = None
        self.table1 = "auth_user"
        self.table2 = "app_accessmanage"

        self.count_csv_records = 0
        self.total_initial_records_table = 0
        self.uploaded_records = 0    

        if not all([self.user, self.file_obj]):
            return False
        
        

        self.__upload(path=settings.CSV_DIR)
        
        if self.uploaded and self.path:
            self.file_identifier = os.path.basename(self.path).split('.')[0]

            ret, inner_msg = self.__read_csv_file()
           
            if ret:
                msg = {
                    "total_records_in_csv":self.count_csv_records,
                    "records_uploaded":0,
                    "records_failed":0,
                    "Message":inner_msg
                }
                return msg 
            else:
                msg = {
                    "total_records_in_csv":self.count_csv_records,
                    "records_uploaded":0,
                    "records_failed":0,
                    "error":"File Uploading Failed."
                }
            return msg


















def __read_csv_file(self):
        created_on = datetime.datetime.now()
        #  
        insert_qry1 = "insert into {} (`username`, `email`, `first_name`, `last_name`,  `password`, `is_superuser`, `is_staff`, `is_active`, `date_joined`) values ".format(self.table1)

        cols = ""
        for columns in constants.ACCESS_MANAGE_COLS:
            cols = cols + "`"+columns+"`,"

        cols_len = len(cols)
        cols = cols[:cols_len - 1]

        insert_qry2 = "insert into {0} ({1}) values ".format(self.table2, cols)
        
        with connection.cursor() as cursor:

            try:
                for df in pd.read_csv(self.path, chunksize=10): 
                    # value_params = []
                    value_param1 = []
                    value_param2 = []
                    value3 = []

                    result = json.loads(df.to_json(orient="records"))
                    # print("result", result)
                    
                    self.count_csv_records += len(df.index)
                    
                                   
                    for row in result:
                        
                        if row["username"] is not None:
                            user_values = "('{0}', '{1}', '{2}', '{3}', '{4}', '{5}', '{6}', '{7}', '{8}')".format(row["username"],row["email"],row["first_name"],row["last_name"],make_password(row["password"]), row["is_superuser"], row["is_staff"], 1, created_on)  
                                                   
                            value_param1.append(user_values)
                            # duplicate = "(email = '{1}', first_name = '{2}', last_name = '{3}', password = '{4}', is_superuser = '{5}', is_staff = '{6}', is_active = '{7}', date_joined = '{8}')".format(row["username"],row["email"],row["first_name"],row["last_name"],make_password(row["password"]), row["is_superuser"], row["is_staff"], 1, created_on) 
                            # value3.append(duplicate) 

                    on_duplicate = " as new_tab on duplicate  KEY UPDATE email = (new_tab.email), first_name = (new_tab.first_name), last_name = (new_tab.last_name), password = (new_tab.password), is_superuser = (new_tab.is_superuser), is_staff = (new_tab.is_staff), is_active = (new_tab.is_active), date_joined = (new_tab.date_joined);"

                    
                           
                    
                    auth_user_qry = insert_qry1 + ",".join(value_param1)+ on_duplicate
                    
                    print("query 1", auth_user_qry)
                    try:
                        cursor.execute(auth_user_qry)
                                                                     
                    except Exception as e:
                        print("error executing", e)
                        return False, "Operational Error. Contact the Administrator"
                    self.__get_user_import_dataframe()
                    try:
                        af = pd.merge(df, self.import_dataframe, on="username", how='left')
                        print("af", af)
                    except Exception as msg:
                        print("msg", msg)
                        return False, "Data is missing in ................"
                    
                    result1 = json.loads(af.to_json(orient="records"))

                    delete_id = ""
                    for row in result1:
                        
                        if row["user_id"] is not None:
                            col_vals = ""
                            delete_id = delete_id + str(row["user_id"])+","
                            for column in constants.ACCESS_MANAGE_COLS:
                                
                                col_vals = col_vals + "'"+str(row[column])+"', "
                            
                            cols_len1 = len(col_vals)
                            col_vals = col_vals[:cols_len1 - 2]

                            
                            
                            access_values = "({})".format(col_vals)
    
                            value_param2.append(access_values)
                    # print("hdfdjghj")
                    # print(delete_id)
                    delete_vals = delete_id.replace(' ', '')[:-1].upper()
                    # print(type(delete_id))
                    # print(delete_vals)

                    

                    delete_qry = "delete from {0} where user_id in ({1})".format(self.table2, delete_vals)
                    print("delete",delete_qry)
                    try:
                        cursor.execute(delete_qry)
                                               
                    except Exception as e:
                        print('error12', e)
                        return False, "Operational Error. Contact the Administrator"
                        
                    final_qry = insert_qry2 + ",".join(value_param2)   
                    print('final_qry', final_qry)
                    try:
                        cursor.execute(final_qry)
                                               
                    except Exception as e:
                        print('error12', e)
                        return False, "Operational Error. Contact the Administrator"
                     
                    
            except ValueError as e:
                print('error13', e)
                return False, "Missing few columns or headers mismatch found in the csv file"
            except Exception as e:
                print('error14', e)
                return False, "Unable to read the file"
        return True, "File successfully uploaded."