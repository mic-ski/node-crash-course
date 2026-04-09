def my_fn(resolve, reject):                                                                                                                                  
    resolve("Done!")   # call whatever function gets passed in as "resolve"

def real_resolve(value):
    print("Resolved with:", value)

def real_reject(value):
    print("Rejected with:", value)

  # now call my_fn with the real functions substituted in
my_fn(real_resolve, real_reject)